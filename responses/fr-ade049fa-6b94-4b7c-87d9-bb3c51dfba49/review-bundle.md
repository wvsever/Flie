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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-83dfe980-c30e-483e-b95a-086a252d2f25

- inputSha256: `45b3f81a526cff41e2e3375a926a0c09f6a816e53546ce89ecd1679f0a913a2a`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-a331e187f5534daea7832beb (context), working-time-definitions-royal-decree-2001/p-78fab3dd20fbb2c9120fbab0 (cited), working-time-definitions-royal-decree-2001/p-e51c226f33daf4fc40a64a83 (cited), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (cited), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (context), working-time-definitions-royal-decree-2001/p-13c143207afd57d27809decd (cited), working-time-definitions-royal-decree-2001/p-b1cad0f7818ebb8c9a53a793 (cited), working-time-definitions-royal-decree-2001/p-eca7d7ddde11eee40b17c6e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-83dfe980-c30e-483e-b95a-086a252d2f25","kind":"definition","title":"Royal decree of 10 June 2001 art. 12: 'normal actual work' is contractual work paid at the normal wage, excluding extra work with or without catch-up rest under arts. 13 to 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-78fab3dd20fbb2c9120fbab0","quote":"Onder \" normale werkelijke arbeid \" wordt verstaan het verrichten van prestaties zoals voorzien in de arbeidsovereenkomst, waarvoor normaal loon verschuldigd is, met uitzondering van de in de artikelen 13, 14 en 15 bedoelde prestaties."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Met \" normale werkelijke arbeid \" wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever."},{"id":"e24","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-e51c226f33daf4fc40a64a83","quote":"Onder \" meerprestaties zonder inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 26, § 1, 1° en 2°, en 26bis, § 2bis, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."},{"id":"e25","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-13c143207afd57d27809decd","quote":"Onder \" meerprestaties mits inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 22, 3°, 24, 25 en 26, § 1, 3°, en § 2, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."},{"id":"e26","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-b1cad0f7818ebb8c9a53a793","quote":"Onder \" andere meerprestaties mits inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."}],"actor":{"text":"Employers declaring working-time data for social security.","evidenceIds":["e1"]},"action":{"text":"Classify as 'normal actual work' the work provided for in the employment contract for which the normal wage is due, excluding the extra work defined in arts. 13, 14 and 15.","evidenceIds":["e1"]},"conditions":[{"text":"Extra work is work giving rise to overtime pay and/or catch-up rest (Report to the King).","evidenceIds":["e2","e3"]},{"text":"Art. 13, extra work without catch-up rest: work under Labour Act arts. 26, § 1, 1° and 2°, and 26bis, § 2bis, for which overtime pay is due under art. 29 of that Act.","evidenceIds":["e24"]},{"text":"Art. 14, extra work with catch-up rest: work under Labour Act arts. 22, 3°, 24, 25 and 26, § 1, 3°, and § 2, for which overtime pay is due under art. 29 of that Act.","evidenceIds":["e25"]},{"text":"Art. 15, other extra work with catch-up rest: work under Labour Act arts. 20, 20bis, 22, 1° and 2°, and 23, for which no overtime pay is due under art. 29 of that Act.","evidenceIds":["e26"]},{"text":"The Report proposes that the employer also declares extra work under arts. 14 and 15, so that the sectors can see how much working time is still at the employer's charge when a risk occurs.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-78fab3dd20fbb2c9120fbab0, p-3d7e94dbbc22c8ec3682e51b). Arts. 13 to 15 (p-e51c226f33daf4fc40a64a83, p-13c143207afd57d27809decd, p-b1cad0f7818ebb8c9a53a793) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","The working-time rules themselves are in their own records: overtime pay (Labour Act art. 29, §§ 1-2) in lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, its conversion into rest (art. 29, § 4) in lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, voluntary overtime (art. 25bis) in lk-fc876204-834e-4308-a492-f7c53de4dfde, and the construction scheme of royal decree no. 213, art. 7, § 1, with its limits of 180 hours a year and one and a half hours a day, in lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e.","Arts. 13 to 15 do not mention art. 25bis of the Labour Act or royal decree no. 213, and art. 15 lists arts. 20, 20bis, 22, 1° and 2°, and 23 but not arts. 20bis/1, 20ter and 20quater. How voluntary overtime, extra hours under royal decree no. 213 and work under those regimes are classified for the declaration is not stated in the decree and stays unknown.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: approved hours could be split into normal and extra work in exports, but whether an hour is overtime, and with or without catch-up rest, is decided under the Labour Act, PC 124 agreements and the payroll provider, not by this definition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971, royal-decree-213-1983 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the record now states only arts. 12 to 15 of the decree; the rules of the Labour Act and royal decree no. 213 are linked instead of restated."]}
```

## lk-90f6f82f-df56-4590-9650-c7e870e2037c

- inputSha256: `9397fe8b4d17b793818e4abccbff84a72849e28dea5b7bb158a6f7c992134873`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90f6f82f-df56-4590-9650-c7e870e2037c","kind":"obligation","title":"Wage Protection Act art. 5 § 4/1: unpaid wages of an illegally staying third-country national whose postal address and account are unknown to the employer are transferred to the Deposit and Consignment Office","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Transfers the wage that has not yet been paid to the postal cheque account of the Deposit and Consignment Office.","evidenceIds":["e2"]},"conditions":[{"text":"The worker is an illegally staying third-country national within the meaning of the Act of 11 February 2013, and both the postal address and the bank or postal cheque account details are unknown to the employer.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 4 March 2013 (Act of 11 February 2013, art. 11).","evidenceIds":["e3"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only unpaid wages of an illegally staying worker whose address and account are unknown.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: unpaid wages of an illegally staying worker whose address and account are unknown."}]}
```

## lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01

- inputSha256: `6059bc474f9873b4968d77d691b9d17301a98959cb64b59e34255d2f266659f5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","kind":"definition","title":"Labour Act art. 35, §§ 1 and 2: night work is work between 20:00 and 06:00; for undertakings in the distribution and related sectors, including e-commerce, work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Employers and employees under the Labour Act.","evidenceIds":["e1"]},"action":{"text":"Night work means work performed between 20:00 and 06:00.","evidenceIds":["e1"]},"exceptions":[{"text":"For undertakings in the distribution sector and related sectors, including e-commerce, night work means work performed between 23:00 and 06:00.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"20:00 to 06:00 in general; 23:00 to 06:00 in the distribution and related sectors.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the definition of night work (art. 35, §§ 1 and 2, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the definition of night work (art. 35, §§ 1 and 2, first sentence)."}]}
```

## lk-973f8ede-2f38-43e8-ab1d-c1164f78f106

- inputSha256: `ed3dc2435a8df392117f03a0811b0adc0845b16a42d7413fdca7f09b8f1ebb31`
- dependencyDigests: `{}`
- passages: cash-wage-payment-royal-decree-2015-12-26/p-c9377d0c3df0ab2ba98e7426 (cited), cash-wage-payment-royal-decree-2015-12-26/p-b293c82364029c9befa72259 (cited), cash-wage-payment-royal-decree-2015-12-26/p-71e84d16370dda74282c0e05 (cited), cash-wage-payment-royal-decree-2015-12-26/p-e99ab5c9a81a95298db07760 (cited), cash-wage-payment-royal-decree-2015-12-26/p-034f54f9117333a529829fbf (context), cash-wage-payment-royal-decree-2015-12-26/p-8495c8a99acb297e84839ffd (cited), cash-wage-payment-royal-decree-2015-12-26/p-b68f46e658f13d2b70ebc568 (context), cash-wage-payment-royal-decree-2015-12-26/p-abe1e10fe9a8f102dd41c3a6 (context), cash-wage-payment-royal-decree-2015-12-26/p-0d7fe93b1330172fe6517217 (cited), cash-wage-payment-royal-decree-2015-12-26/p-9762e98d70dd671202b612a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","kind":"obligation","title":"Royal decree of 26 December 2015: a sectoral implicit agreement or custom on cash payment of wages counts only if notified, not contested and published under that decree; cash payment ends two months after a published contestation or termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015"},{"id":"e2","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen"},{"id":"e3","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven."},{"id":"e4","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit."},{"id":"e5","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3"},{"id":"e6","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e7","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector."},{"id":"e8","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e9","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen."},{"id":"e10","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e11","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-0d7fe93b1330172fe6517217","quote":"Inwerkingtreding : 29 januari 2016"}],"actor":{"text":"Organisations represented in the competent joint body, and its chair.","evidenceIds":["e1","e2","e3"]},"action":{"text":"An organisation represented in the joint body notifies the implicit agreement or custom, with a description, to the chair by registered letter; without a reasoned negative reaction the joint body takes note of it and it is published, with its description, on the website of the FOD WASO.","evidenceIds":["e4","e1","e5","e6","e3"]},"conditions":[{"text":"A collective agreement concluded in a joint body does not need this procedure; it applies to an implicit agreement or a custom.","evidenceIds":["e7","e4"]}],"exceptions":[{"text":"Contestation: each represented organisation may contest the implicit agreement or reject the custom by a reasoned reaction within six months of the notification. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e2","e8"]},{"text":"Termination: a represented organisation may later terminate a published implicit agreement or custom, with reasons. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Notification was possible during twelve months after the publication of the Act of 23 August 2015. The archive does not hold that Act or its publication date.","evidenceIds":["e1"]},{"text":"In force since 29 January 2016 (Justel header).","evidenceIds":["e11"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The notices on the FOD WASO website are not archived, so whether an implicit agreement or custom was published for joint committee 124 is UNKNOWN.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only the procedure for a sectoral implicit agreement or custom on cash payment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e4"],"note":"Atomic successor: the procedure for a sectoral implicit agreement or custom on cash payment."}]}
```

## lk-b06e7bf8-f75c-4a49-929a-26e0d360a567

- inputSha256: `a720db20b0d36c78819768233132edbd5a127433bc86a605341464876878fe4d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b06e7bf8-f75c-4a49-929a-26e0d360a567","kind":"obligation","title":"Labour Act art. 35, § 4: an employer in the distribution and related sectors that plans, for economic reasons, to change the existing night premiums refers the plan to the joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"An employer in the distribution sector or related sectors, including e-commerce, that intends for economic reasons to change the existing premiums and benefits of workers who started before 1 June 2026.","evidenceIds":["e1","e2"]},"action":{"text":"Refers the matter to the joint committee, so that the committee can test the planned changes against the sector agreements and make recommendations to support the social dialogue in the undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Art. 35 sets no time limit, form or sanction for the referral in the passage read.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence)."}]}
```

## lk-b9de5988-4bc6-458a-abab-43296e568523

- inputSha256: `93cec31342d9e9cceda9fa27e76e51d947713bec90f76a78710be6b1ef56a17c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9de5988-4bc6-458a-abab-43296e568523","kind":"financial","title":"Labour Act art. 35, § 2: in the distribution and related sectors, premiums linked to the hours between 20:00 and 06:00 apply to workers who start from 1 June 2026 only for work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their new workers who start from 1 June 2026.","evidenceIds":["e1","e2"]},"action":{"text":"Premiums and benefits linked to the hours between 20:00 and 06:00 under agreements, regulations or the work rules apply only to work performed between 23:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"A new worker is a person employed under an employment relationship whose performance starts from 1 June 2026.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"An agreement, a regulation or the work rules may depart from this, if the departure takes effect after 1 June 2026.","evidenceIds":["e6"]},{"text":"Workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as new workers.","evidenceIds":["e7"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences)."}]}
```

## lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6

- inputSha256: `35767a07855a9b6813271f6639cbe0a7f9d25d1db7320132c8c693875dc9d1cc`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (cited), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (cited), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (cited), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6","kind":"obligation","title":"Work Rules Act art. 13: work rules and amendments are dated and signed by the employer and contain an attestation that the workers were properly consulted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"in geval van wijziging in de reglementsbepalingen betreffende:"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"o) de dagen ter vervanging van de feestdagen;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.)"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Dates and signs the work rules and each amendment, which must contain an attestation of the regular consultation of the workers.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where a works council drew up the rules (art. 11), at least two council members representing the workers also sign.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 14, 1°: the rules of arts. 11, 12 and 13 do not bind for a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods made under a derogation from the general working-time scheme set by the working-time legislation. Instead, the employer informs the workers concerned at least twenty-four hours in advance by a notice posted in the premises; the notice is dated and signed and states the date the changed scheme takes effect.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Art. 14, 2°: the rules of arts. 11, 12 and 13 do not bind for changes to the work-rules entries listed in a) to v), among them o) the days replacing public holidays and p) the duration and allocation rules of annual holidays (or the reference to the statutory rules) and the dates of the collective annual holiday; the other items (insurer, funds, inspection addresses, names of works-council, committee and union-delegation members, first aid, termination procedure, applicable CAOs and others) are in the cited passages.","evidenceIds":["e4","e8","e9","e10"]},{"text":"Art. 14, 3° (inserted by the Act of 17 July 2023, in force 1 January 2024): the rules of arts. 11, 12 and 13 do not bind for inserting or changing the entry of art. 6, § 1, 10°, c), the formalities the worker must follow when incapacity for illness or accident occurs during annual holidays.","evidenceIds":["e4","e11","e12","e13"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-32bab221b13f5525e0fd6f06.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","LR5 improvement 2026-12-11: the art. 14 exceptions (p-14934ed1853f7af5150a274c, p-0397a79e945492870dc25f2a; art. 6, § 1, 10°, c) in p-b02ac756b6b83d0db22bbfa4) were added: the art. 13 dating, signing and attestation duty does not bind the art. 14 cases. The 24-hour notice regime is also recorded in lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb; the collective-agreement insertion routes that bypass arts. 11 and 12 are in lk-ffd0e074-058b-4a32-af04-7b59c8050628. Whether arts. 11 and 12 themselves are otherwise required is not stated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from work-rules-act-1965 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated remark was removed."]}
```

## lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a

- inputSha256: `6a34a96945d911d72f98ac9663b76a9f1d429df9f2e7003dcf80e7355b7da874`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a","kind":"exception","title":"Labour Act art. 14, § 1: in retail shops where Sunday work is not already allowed under art. 13, workers may work on Sunday from 08:00 to noon","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"Nochtans kan de Koning in bepaalde gemeenten :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag verbieden of de duur ervan beperken;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen."}],"actor":{"text":"Employers of retail shops other than those where Sunday work is allowed under art. 13.","evidenceIds":["e1"]},"action":{"text":"May employ workers on Sunday from 08:00 to noon.","evidenceIds":["e1"]},"exceptions":[{"text":"In certain municipalities the King may prohibit this Sunday work or limit its duration.","evidenceIds":["e2","e3"]},{"text":"In certain municipalities the King may allow it for at most six weeks a year at other hours or for longer when special circumstances require.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"08:00 to 12:00; at most six weeks a year of other or longer hours by royal decree.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Royal decrees made under this paragraph for certain municipalities were not searched. The royal decree of 3 December 1987 repealed two earlier municipal decrees: that of 30 December 1920 (sixteen Brussels municipalities) and that of 9 October 1922 (Ghent, Liège, Antwerp and suburbs).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1)."}]}
```

## lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746

- inputSha256: `1437517e3451fd02e16889bee6fadb35db40ce068fee833e15ececc8415c30cf`
- dependencyDigests: `{}`
- passages: scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-3e17c64507281680d494abe5 (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746","kind":"obligation","title":"Wage Protection Act art. 5 § 6 and royal decree of 5 March 1986 art. 3: when the wage or the account is attached or assigned, the part that cannot be attached or assigned is paid by hand or by circular cheque, at the worker's choice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check."},{"id":"e2","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht"},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;"},{"id":"e6","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"2) in geval van beslag, een afschrift van de aanzegging van het beslag."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"<W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The employer; for an attached or assigned account, the worker informs the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Pays the part of the wage that cannot be assigned or attached by hand or by circular cheque, at the worker's choice, at the worker's request.","evidenceIds":["e3","e1"]},"conditions":[{"text":"The worker's wage, or the balance of the bank or postal cheque account to which it is paid, is attached or assigned.","evidenceIds":["e4"]},{"text":"For an attached or assigned account balance, the worker informs the employer by registered letter at the latest on the fourth working day before the normal pay day. For an assignment the letter encloses a copy of the notification of the assignment to the assigned debtor, or a document from that debtor showing that the account balance is assigned; for an attachment, a copy of the notice of the attachment.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"§ 6 was replaced from 1 January 2007 (Act of 27 December 2005, art. 8). The words 'circulaire cheque' were inserted in § 6 by art. 9 of the Act of 2 April 2026; the consolidation footnote gives 1 January 2026 as its date of effect, before the date of that Act, which is not archived.","evidenceIds":["e7","e8"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The Act says 'op verzoek van de werknemer' and also allows another method set by the King; the royal decree gives the worker the choice between payment by hand and circular cheque. What happens when the worker does not inform the employer in time is not stated.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only payment when the wage or the account is attached or assigned.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e3"],"note":"Atomic successor: payment when the wage or the account is attached or assigned."}]}
```

## lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd

- inputSha256: `7c378dc1d376eefc2162ab3bc26f063605d4ee1efe55243e46b00434ae8277e6`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd","kind":"obligation","title":"Labour Act art. 16: employees who work on Sunday under arts. 12 to 15 get catch-up rest within the following six days: a full day after more than four hours, at least half a day otherwise","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."}],"actor":{"text":"Employees who do Sunday work under arts. 12, 13, 14 or 15 (the right); their employer grants the rest.","evidenceIds":["e1"]},"action":{"text":"Are entitled to catch-up rest for the Sunday work.","evidenceIds":["e1"]},"conditions":[{"text":"Half-day rest (Sunday work of four hours or less) is granted before or after 13:00, and on that day no more than five hours of work may be done.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The King may prescribe another catch-up rest scheme, but may not change the duration set in the second paragraph except to set it at the actual duration of the Sunday work done.","evidenceIds":["e4"]},{"text":"Section 1 of chapter III, which holds art. 16, does not apply to: staff of the State, provinces, municipalities and their public bodies, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists and specialists in training (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less; at most five hours of work on a half-rest day.","evidenceIds":["e2","e3"]}],"limitations":["Added 9 December 2026 outside the research queue: arts. 15 and 16 were not covered by the P1-035 Labour Act propositions. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","Read the original.","Change 2026-12-09: quote e3 extended from \"of na 13 uur ...\" to the whole clause starting \"in dit laatste geval moet de inhaalrust worden verleend\", because the shorter quote did not carry the duty to grant the half-day rest nor the \"before\" alternative that the condition states; claims unchanged. Royal decree no. 213 art. 4 and the PC 124 rest-days agreements give their own catch-up rest for work on sector rest days (not Sundays); they do not prescribe another art. 16 scheme.","No royal decree prescribing another catch-up scheme under the third paragraph for construction (PC 124) is archived; sector rules or a collective agreement may change when the rest is taken. Young workers have their own catch-up rule in art. 33 (proposition lk-9159858f-fae9-474e-9543-e38d9e618a83).","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exclusions of arts. 3 to 3quater were added as an exception."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### working-time-definitions-royal-decree-2001 p-a331e187f5534daea7832beb (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 11. <KB 2002-11-05/43, art. 1, 002; Inwerkingtreding : 01-01-2003> Onder " arbeidsregeling " wordt verstaan :
1° het aantal dagen per week gedurende dewelke de werknemer normaal geacht wordt arbeid te verrichten, voor zover de werknemer een vast aantal dagen per week werkt;
2° het gemiddeld aantal dagen per week gedurende dewelke de werknemer wordt geacht arbeid te verrichten, indien de werknemer niet een vast aantal dagen per week werkt.
```

### working-time-definitions-royal-decree-2001 p-78fab3dd20fbb2c9120fbab0 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 12. Onder " normale werkelijke arbeid " wordt verstaan het verrichten van prestaties zoals voorzien in de arbeidsovereenkomst, waarvoor normaal loon verschuldigd is, met uitzondering van de in de artikelen 13, 14 en 15 bedoelde prestaties.
```

### working-time-definitions-royal-decree-2001 p-e51c226f33daf4fc40a64a83 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 13. Onder " meerprestaties zonder inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 26, § 1, 1° en 2°, en 26bis, § 2bis, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
```

### working-time-definitions-royal-decree-2001 p-9ab7cc90974acad637eb8c05 (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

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

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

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

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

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

### working-time-definitions-royal-decree-2001 p-13c143207afd57d27809decd (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 14. Onder " meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 22, 3°, 24, 25 en 26, § 1, 3°, en § 2, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
```

### working-time-definitions-royal-decree-2001 p-b1cad0f7818ebb8c9a53a793 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 15. Onder " andere meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
HOOFDSTUK IV. - Schorsing van de uitvoering van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-eca7d7ddde11eee40b17c6e8 (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 16. Onder " inhaalrust " wordt verstaan :
1° " inhaalrust, andere dan inhaalrust bouwbedrijf " : de afwezigheid van het werk, met uitzondering van de in 2° en 3° bedoelde inhaalrust, wegens rust overeenkomstig de artikelen 16, 26bis, 29, § 4, 32, § 2, en 33 van de arbeidswet of de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen. Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;
2° " inhaalrust bouwbedrijf " : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren of een binnen het paritair comité voor het bouwbedrijf afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;
3° " inhaalrust in het kader van arbeidsduurvermindering " : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-90f6f82f-df56-4590-9650-c7e870e2037c, lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-90f6f82f-df56-4590-9650-c7e870e2037c, lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-90f6f82f-df56-4590-9650-c7e870e2037c, lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### cash-wage-payment-royal-decree-2015-12-26 p-c9377d0c3df0ab2ba98e7426 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Artikel 1. Het loon wordt in giraal geld uitbetaald vanaf de inwerkingtreding van de wet van 23 augustus 2015 tot wijziging van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wat de uitbetaling van het loon betreft.
Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector.
Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b293c82364029c9befa72259 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 2. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015, om het sectoraal impliciet akkoord of het sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand, evenals een beschrijving ervan, ter kennis te brengen van het paritair orgaan. De beschrijving dient, desgevallend, een specifiëring omtrent het toepassingsgebied van het akkoord of gebruik binnen de sector te omvatten.
De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze kennisgeving naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
Een ontvangstbewijs dat de datum van deze kennisgeving vermeldt, wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-71e84d16370dda74282c0e05 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 3. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen door een gemotiveerde negatieve reactie ter kennis te brengen van het paritair orgaan. Deze negatieve reactie wordt gericht aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze negatieve reactie naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De voorzitter plaatst dit punt op de agenda van de eerstvolgende vergadering. In het proces-verbaal van deze vergadering neemt het paritair orgaan akte van de betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik.
Het bestaan van een betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-e99ab5c9a81a95298db07760 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 4. Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3, plaatst de voorzitter de kennisgeving van het sectoraal impliciet akkoord of van het sectoraal gebruik op de agenda van de eerstvolgende vergadering van het paritair orgaan. In het proces-verbaal van de vergadering neemt het paritair orgaan akte van het sectoraal impliciet akkoord of het sectoraal gebruik, eventueel verduidelijkt, evenals de beschrijving ervan. Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-034f54f9117333a529829fbf (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Tekst
```

### cash-wage-payment-royal-decree-2015-12-26 p-8495c8a99acb297e84839ffd (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 5. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen. Deze opzegging wordt gemotiveerd en ter kennis gebracht van de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze opzegging naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De opzegging wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b68f46e658f13d2b70ebc568 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 6. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-abe1e10fe9a8f102dd41c3a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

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
Dossiernummer : 2015122634
Naar boven
Naar boven
```

### cash-wage-payment-royal-decree-2015-12-26 p-0d7fe93b1330172fe6517217 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Titel
2015205796
26 DECEMBER 2015. - Koninklijk besluit tot vaststelling van de nadere regels voor het vaststellen en bekendmaken van een sectoraal impliciet akkoord of een sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 19 januari 2016
Nummer: 2015205796
bladzijde: 1890
Dossiernummer: 2015-12-26/34
Inwerkingtreding : 29 januari 2016
```

### cash-wage-payment-royal-decree-2015-12-26 p-9762e98d70dd671202b612a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Inhoudstafel
```

### work-rules-act-1965 p-68d67576153180eaabb523d6 (context by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 12quater. (oud art. 12ter) <Ingevoegd bij W 1994-12-21/31, art. 83; Inwerkingtreding : 02-01-1995> De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die in het kader van de bepalingen van artikel 20bis, § 1, laatste lid, en artikel 26bis, § 1, derde lid, opmerkingen heeft gemaakt in het register bepaald bij artikel 12, derde lid, van deze wet, gedurende een periode van zes maanden die aanvangt op het ogenblik waarop de opmerkingen ingeschreven werden in het register, behalve om redenen die vreemd zijn aan het inschrijven van deze opmerkingen. <W 2007-05-17/48, art. 21, 019; Inwerkingtreding : 19-06-2007>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan he bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever een forfaitaire vergoeding betalen gelijk aan het loon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (context by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (context by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-27861bf59b3c5ef04e7b34d0 (cited by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 3.§ 1. Wanneer het loon van de werknemer of het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, het voorwerp zijn van een overdracht of een beslag, betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check.
§ 2. In geval van overdracht van of in geval van beslag op het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :
1) in geval van overdracht, hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;
2) in geval van beslag, een afschrift van de aanzegging van het beslag.
----------
(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-3e17c64507281680d494abe5 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 februari 1986.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (context by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

