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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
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

## lk-99e8ade9-067c-49b8-9429-8d0eca0867d0

- inputSha256: `6a362ab7987ae84d3a35fb1b8d35c7e53bc4146f2fb3da5313bc39bacca23672`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-fcdb6e0f72954cda261128b9 (context), vat-code-art-53/p-913fbbb3f03d7512a8f70c40 (cited), vat-code-art-53/p-9c6d0e72f87b0086e89bbd48 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (cited), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (context), vat-code-art-53/p-e98394d3092186eec0c55e8e (context), vat-code-art-53/p-f4bce07e4d4a1e9671870154 (cited), vat-code-art-53/p-357ac86d2ae359237d293e2f (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99e8ade9-067c-49b8-9429-8d0eca0867d0","kind":"amendment","title":"VAT Code art. 53, § 2bis amended on 20 February 2026 (Act of 10 February 2026, art. 4): parties may agree to deviate from the King's structured e-invoice standards if they respect 'the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU', where the text in force from 1 January 2026 named EN 16931-1 and CEN/TS 16931-2; art. 4 also deleted 'of 3°' (VAT numbers under art. 50, § 1, first paragraph, 3°) from the first paragraph, 1°, a) and the fifth paragraph, which the second FisconetPlus copy of the 20 February 2026 text still shows","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-e4fca6f1cff90b5854bc330c","quote":"§ 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-f4bce07e4d4a1e9671870154","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen"},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het vijfde lid, worden de woorden \"of 3° \" opgeheven;"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;"}],"actor":{"text":"A Belgian-established taxable person bound to issue structured electronic invoices under art. 53, § 2bis, and its customer.","evidenceIds":["e2"]},"action":{"text":"May agree with the customer to deviate from the King's standards only if the invoice respects the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU (from 20 February 2026); from 1 January 2026 until then the text named EN 16931-1 and CEN/TS 16931-2.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 4, 1° and 3° of the Act of 10 February 2026 delete the words 'of 3°' in the first paragraph, 1°, a) and in the fifth paragraph of § 2bis, so from 20 February 2026 item a) covers only taxable customers that must give a VAT number under art. 50, § 1, first paragraph, 1°. Item b), which the Act did not change, still covers a VAT unit one of whose members must give its sub-VAT number under art. 50, § 1, first paragraph, 6°. The first FisconetPlus copy of the 20 February 2026 text shows this; the second copy of the same date still reads '1° of 3°', like the 1 January 2026 text, and is not up to date on this point.","evidenceIds":["e5","e6","e7","e9","e10","e11"]}],"exceptions":[{"text":"The same amendment added the exception for recipients technically unable to receive a structured e-invoice (covered by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e8"]}],"timing":[{"text":"§ 2bis applies from 1 January 2026 (Act of 6 February 2024, art. 3); the deviation wording changed on 20 February 2026 (Act of 10 February 2026, arts. 4 and 11).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69. Passages cited: p-72f5aef3b5b710f5b8d1cbdc and p-f4bce07e4d4a1e9671870154 (two copies dated 20.02.2026), p-913fbbb3f03d7512a8f70c40 (version from 1 January 2026), history lines p-c9b411e2e9d0e3a98e4a8e2c and p-e4fca6f1cff90b5854bc330c.","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The two FisconetPlus copies of the 20 February 2026 text differ in '1°' against '1° of 3°'. The archived Justel text of the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 3°) settles it: 'of 3°' was deleted, so the first copy is right. What art. 50, § 1, first paragraph, 3° covers was not read here.","For Flie: Peppol BIS Billing 3.0 is an EN 16931 syntax binding; a deviation agreement is the company's choice, not Flie's. Flie should keep producing EN 16931-conformant UBL.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-act-2026-02-10 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: item b) on VAT units is now stated next to item a)."]}
```

## lk-c22859ae-a81d-499a-98d7-278a0f046960

- inputSha256: `ea55f79f0f82e742cc7dd721eff3107b64fe28ec62b3b6abe586ebf6f281c980`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-3c0b92def43f006596ace872 (context), unemployment-royal-decree-1991/p-091f2ff427eb51c8ffb3598b (cited), unemployment-royal-decree-1991/p-89d8ac88c232e05d48a5d32e (cited), unemployment-royal-decree-1991/p-95b2a045c1ace91ab0ac2159 (context), unemployment-royal-decree-1991/p-e6700de650fb39b7273ac7e5 (cited), unemployment-royal-decree-1991/p-a647ea1a1e91a46448a73b9c (context), unemployment-royal-decree-1991/p-d13d23dfb8956ebdd57e2157 (cited), unemployment-royal-decree-1991/p-cd5f4f8f8fbce15c7439fc8c (context), unemployment-royal-decree-1991/p-0cec444a09157796a2c4b234 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c22859ae-a81d-499a-98d7-278a0f046960","kind":"definition","title":"Unemployment royal decree art. 79bis § 3: local employment agency (PWA) work is limited to listed users and activities (households, local authorities, schools and non-profits, horticulture and agriculture); commercial undertakings such as construction companies are not in the list (Walloon Region version quoted; Flemish Region version repealed from 2018)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"ten behoeve van natuurlijke personen"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"hulp voor klein tuinonderhoud;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d13d23dfb8956ebdd57e2157","quote":"De aanschafprijs van een PWA-cheque bedraagt 7,00 euro."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"11° de plaatselijke werkgelegenheidsagentschappen (PWA)."},{"id":"e12","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort."},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"2° ten behoeve van de lokale overheden, de activiteiten van \" stadswacht \""},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."}],"actor":{"text":"Users of local employment agency (PWA) workers and the agencies.","evidenceIds":["e1"]},"action":{"text":"PWA activities are limited to: help for natural persons (supervising the sick or children, administrative formalities, small garden maintenance, and household help only for legacy cases); city-watch and unmet-needs activities for local authorities; volunteer-type activities for schools, non-profits and non-commercial associations; in horticulture, the activities within the Joint Committee for horticulture, except mushroom growing and the planting and upkeep of parks and gardens; and in agriculture, seasonal activities at planting and harvest peaks and other temporary activities. The quotes come from the Walloon Region version of the article, which adds a pilot-project category (6°); items 1° to 5° read the same in the federal base text.","evidenceIds":["e1","e2","e3","e4","e17","e16","e15"]},"conditions":[{"text":"The activities of items 3° (unmet needs, for local authorities), 4° (schools, non-profits and non-commercial associations) and 6° (pilot project) may be performed only where the agency has not found them in the regular labour circuits in the municipality. The city-watch activities of item 2° are not subject to this condition.","evidenceIds":["e18"]},{"text":"Local employment agencies (PWA) are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 11°, as inserted with effect from 1 July 2014). As long as the regions keep a PWA system, the federal authority continues the existing payment of unemployment benefits of the workers employed through an agency. Under art. 94 § 1 of the Special Act the authorities charged under existing rules keep exercising those competences under those rules as long as the regional parliament and government have not amended or repealed them. Read together, each regional version of art. 79bis is that region's own rule and the federal base text counts only where a region has not replaced it; this is a reading, see limitations.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Laying out and maintaining parks and gardens for the horticultural sector is expressly excluded, as is mushroom growing; small garden maintenance for natural persons is a separate, allowed activity (item 1°, d).","evidenceIds":["e15","e3"]}],"timing":[{"text":"The Flemish Region version of art. 79bis was repealed by the Flemish decree of 7 July 2017 with effect from 1 January 2018.","evidenceIds":["e10"]}],"quantities":[{"text":"Purchase price of a PWA cheque between EUR 5.95 and 7.45 under art. 79bis § 2 of the federal base text; the German-speaking Community version of art. 79 states a price of EUR 7.00 per PWA cheque. Both are recorded; which one a user pays follows from the regional allocation described in the limitations, which is a reading and not a quoted rule.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-32c892b1b7b95e539427218f8745aac9 (p-091f2ff427eb51c8ffb3598b, p-e6700de650fb39b7273ac7e5, p-d13d23dfb8956ebdd57e2157). Context passage: p-89d8ac88c232e05d48a5d32e (repeal of the Flemish Region version).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 11° and art. 94 § 1 are recorded: PWA is a regional matter from 1 July 2014 and existing rules stay until the region changes them. The archived royal decree holds a federal base text of art. 79bis, a Walloon Region version (quoted here, last amended with effect from 1 January 2026), a repealed Flemish Region version and a German-speaking Community version; art. 79 also has Walloon, Brussels, German-speaking Community and Flemish versions. On that basis the Walloon version applies in the Walloon Region, the rule no longer applies in the Flemish Region, and the German-speaking Community version (with the EUR 7.00 cheque) is that Community's own; no Brussels-Capital Region version of art. 79bis is in the archived text, so there the federal base text would still be the rule. This allocation is a reading of the Special Act and the version labels, not a quoted rule: that the German-speaking Community exercises this regional competence rests on a transfer that is not archived, and the Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The listed user categories do not include commercial construction undertakings, so PWA workers do not appear usable for a construction company's site work; this is a reading of the list, not a verified exclusion.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of item 5° and the items to which the labour-circuit condition applies are now stated."]}
```

## lk-cc8ee435-4894-407d-942e-a2125643734b

- inputSha256: `1765ebd429d0efb5ee6817c032b28b2bf64b45ef0a3d3a9df174a8c5c5848500`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-9db4da0c8c6f2efbb0728340 (context), unemployment-royal-decree-1991/p-bd23f0e5275d4015ed91024a (cited), unemployment-royal-decree-1991/p-bda56b4668a578b4f09f46c6 (cited), unemployment-royal-decree-1991/p-6d035117cfc1fabf4bf70f88 (context), unemployment-royal-decree-1991/p-3522d3b158d4ae868d796e01 (context), unemployment-royal-decree-1991/p-f160718850a5fbc60d2b2d9e (cited), unemployment-royal-decree-1991/p-022fba141e97389b000c39a9 (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (context), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (cited), programme-act-2025-07-18/p-4de7135462e293a6ead7e7a4 (context), programme-act-2025-07-18/p-1cfe11039c3103b368e30d37 (context), programme-act-2025-07-18/p-04b99fcf9255da731af3644c (cited), programme-act-2025-07-18/p-a987f09d0f8c94e4846be11d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc8ee435-4894-407d-942e-a2125643734b","kind":"threshold","title":"Unemployment royal decree art. 52bis: leaving a job, refusing work or outplacement can exclude benefits for 4 to 52 weeks; with 3,120 working days a worker leaving a job may once choose a six-month benefit limit instead","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"2° een werkweigering of het zich niet aanmelden bij een werkgever;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"een werkverlating in de zin van artikel 51, "},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-f160718850a5fbc60d2b2d9e","quote":"het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"met het opzet uitkeringen aan te vragen;"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33."},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-8349ff01b7b8f63703482921","quote":"is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-04b99fcf9255da731af3644c","quote":"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven."},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd."},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd"}],"actor":{"text":"A worker unemployed after leaving a job, refusing suitable work or failing to report to an employer, or (aged 45+) refusing employer-organised outplacement.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Can be excluded from benefits for 4 to 52 weeks (§ 1, which lists further grounds such as not reporting to the employment service or the failure of an individual action plan). Under § 2 he can lose the right to benefits when the job leaving or refusal was done with the intent to claim or keep benefits, and he loses it when he again becomes unemployed in the sense of § 1 within a year of the event that led to an earlier § 1 decision.","evidenceIds":["e1","e7","e11","e8"]},"conditions":[{"text":"For job leaving, the worker may once request that the exclusion be replaced by keeping benefits for at most six months, if he shows at least 3,120 working and assimilated days when leaving; the irrevocable request must reach the unemployment office within thirty days of notification.","evidenceIds":["e4","e5","e6"]},{"text":"The period of at most six months runs from the date on which benefits are claimed after leaving the job and is, where applicable, limited to the period for which the right to benefits was acquired under art. 63, § 2, or art. 114, § 1.","evidenceIds":["e17","e15"]},{"text":"The loss of the right under § 2 ends only when the worker again meets the admission conditions of art. 30 or 33.","evidenceIds":["e12"]}],"exceptions":[{"text":"For failing to put the employer on notice to offer outplacement (art. 51 § 1, 9°), a worker who immediately resumed work for a new employer or principal for at least two uninterrupted months is not regarded as voluntarily unemployed.","evidenceIds":["e9"]},{"text":"An unemployed person who starts training for a shortage occupation in the first three months of that period, and completes it successfully, gets one extension of at most six months, with the same limit of arts. 63, § 2, and 114, § 1.","evidenceIds":["e16","e15"]}],"timing":[{"text":"The six-month option (§ 1) and the rule that the § 2 exclusion ends only on new admission under art. 30 or 33 are the wording in force from 1 March 2026 (Act of 18 July 2025).","evidenceIds":["e10"]},{"text":"Transitional rule: the six-month option (inserted in § 1 by art. 118, 1° of the Programme Act of 18 July 2025) applies where the suitable job is left after 28 February 2026 (art. 208 of that Act).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Exclusion 4-52 weeks; option threshold 3,120 days; six-month benefit limit, once extended by at most six months for completed shortage-occupation training; 30-day request deadline.","evidenceIds":["e1","e4","e5","e6","e16"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-bd23f0e5275d4015ed91024a, p-bda56b4668a578b4f09f46c6, p-f160718850a5fbc60d2b2d9e).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","Outplacement obligations of employers (CAO no. 82, Act of 5 September 2001) were not read. Low direct relevance to Flie.","The record states § 1 (temporary exclusion) and § 2 (loss of the right) together because § 2 builds on an earlier § 1 decision; each clause names its paragraph. § 3 (four weeks for the case of art. 51, § 1, second paragraph, 11°) is not stated.","9 December 2026 follow-up: art. 208 of the Programme Act of 18 July 2025 (source programme-act-2025-07-18) was read and recorded. Outplacement duties of employers (National Labour Council agreement no. 82 of 10 July 2002 and the Act of 5 September 2001) remain unread and are not archived.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the single extension for training in a shortage occupation and the limit of arts. 63 and 114 are now stated."]}
```

## lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb

- inputSha256: `e8b732132623fd891d618fa4e8b08c553852b0b9a382da422de245402bab3bf8`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb","kind":"deadline","title":"Social Security Act of 27 June 1969, art. 30bis, § 3, fifth and sixth paragraphs: a jointly liable contractor or principal without staff or without own social debts is shown as a debtor in the public database if it does not pay within thirty days after a registered formal notice","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."}],"actor":{"text":"A contractor or principal without staff, or one identified by RSZ as an employer without own social debts, that is held jointly liable under §§ 3 and 4.","evidenceIds":["e1","e2"]},"action":{"text":"Is shown as a debtor in the database accessible to the public if it does not settle the amounts claimed; the party without staff is treated as an employer that is a debtor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The sums claimed under joint liability count as social debts in these two situations. The text does not say so for other jointly liable parties.","evidenceIds":["e3"]}],"timing":[{"text":"Within thirty days after a registered formal notice is sent.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thirty days.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Split on 23 December 2026 from lk-779d3696-bfdc-4084-9c84-e2ecd192aafc; this record states only the listing of a jointly liable party that does not pay (§ 3, fifth and sixth paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-779d3696-bfdc-4084-9c84-e2ecd192aafc","evidenceIds":["e1"],"note":"Atomic successor: the listing of a jointly liable party that does not pay (§ 3, fifth and sixth paragraphs)."}]}
```

## lk-d5f1d418-7564-4529-bf2d-5db80521a4df

- inputSha256: `822f8a92f2e2c38b4d55cb19f6d20453eafcf4c12e917044b8e9ce101643c691`
- dependencyDigests: `{"lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e": "a5b4b32d887d9e098ef1da2e62e3b28841137d21ba25d56153a5ae7067c8aa26"}`
- passages: temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (cited), temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context), nar-cao-108-temporary-work-coordinated/p-1665b32ff343c23563a0ccf7 (context), nar-cao-108-temporary-work-coordinated/p-a4066e06c352bcce4773202e (cited), nar-cao-108-temporary-work-coordinated/p-37146261ce389e1db803172b (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5f1d418-7564-4529-bf2d-5db80521a4df","kind":"obligation","title":"Temporary Work Act art. 8bis: successive daily agency contracts at the same user are allowed only if the user can show a need for flexibility; otherwise the agency owes the agency worker an indemnity of two weeks' wages","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4066e06c352bcce4773202e","quote":"[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume\nbij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is\naan de aard van de opdracht.]1"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124\nvoor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen\nwat de duur en de procedure van die tijdelijke arbeid betreft."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"The user, who must show the need; the temporary-work agency, which owes the indemnity.","evidenceIds":["e1","e2"]},"action":{"text":"The user must be able to show the need for flexibility that justifies successive daily agency contracts. If the user cannot, the agency owes the agency worker, besides wages, an indemnity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Successive daily contracts are agency contracts at the same user that each last at most 24 hours and follow each other immediately, or are separated at most by a public holiday or by the usual inactivity days that apply at the user for the worker category concerned.","evidenceIds":["e3"]},{"text":"How the need is shown is set by a generally binding collective agreement of the National Labour Council. Under agreement no. 108, art. 33, § 3 the need is proved for as far as and to the extent that the work volume depends on external factors, fluctuates strongly or is linked to the nature of the assignment.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Construction (Joint Committee 124): agreement no. 108, art. 11, § 1 allows no daily agency contract between the agency and the agency worker, so on its text art. 8bis leaves a construction user no room for them.","evidenceIds":["e6","e7"]}],"timing":[{"text":"In force from 1 September 2013.","evidenceIds":["e8"]}],"quantities":[{"text":"Indemnity equal to the wage that would have been due under a two-week agency contract.","evidenceIds":["e2"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-e5de4690e307dfe89bd5fd83).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","Agreement no. 108 was read in the coordinated text of the National Labour Council (no. 108/2 of 24 July 2018 included), not in the Official Gazette. The construction ban and its consequences are recorded in lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e and in arts. 11 and 15 of the PC 124 agreement of 4 December 2014.","Split on 23 December 2026 from lk-e3535fea-65e8-49d5-842e-95019cfa7b82; this record states only the need for flexibility and the indemnity.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e3535fea-65e8-49d5-842e-95019cfa7b82","evidenceIds":["e1"],"note":"Atomic successor: the need for flexibility and the indemnity."},{"type":"DEPENDS_ON","target":"lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e","evidenceIds":["e1"],"note":"That record holds the ban on one-day agency contracts in construction."}]}
```

## lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6

- inputSha256: `35767a07855a9b6813271f6639cbe0a7f9d25d1db7320132c8c693875dc9d1cc`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (cited), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (cited), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (cited), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6","kind":"obligation","title":"Work Rules Act art. 13: work rules and amendments are dated and signed by the employer and contain an attestation that the workers were properly consulted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"in geval van wijziging in de reglementsbepalingen betreffende:"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"o) de dagen ter vervanging van de feestdagen;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.)"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Dates and signs the work rules and each amendment, which must contain an attestation of the regular consultation of the workers.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where a works council drew up the rules (art. 11), at least two council members representing the workers also sign.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 14, 1°: the rules of arts. 11, 12 and 13 do not bind for a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods made under a derogation from the general working-time scheme set by the working-time legislation. Instead, the employer informs the workers concerned at least twenty-four hours in advance by a notice posted in the premises; the notice is dated and signed and states the date the changed scheme takes effect.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Art. 14, 2°: the rules of arts. 11, 12 and 13 do not bind for changes to the work-rules entries listed in a) to v), among them o) the days replacing public holidays and p) the duration and allocation rules of annual holidays (or the reference to the statutory rules) and the dates of the collective annual holiday; the other items (insurer, funds, inspection addresses, names of works-council, committee and union-delegation members, first aid, termination procedure, applicable CAOs and others) are in the cited passages.","evidenceIds":["e4","e8","e9","e10"]},{"text":"Art. 14, 3° (inserted by the Act of 17 July 2023, in force 1 January 2024): the rules of arts. 11, 12 and 13 do not bind for inserting or changing the entry of art. 6, § 1, 10°, c), the formalities the worker must follow when incapacity for illness or accident occurs during annual holidays.","evidenceIds":["e4","e11","e12","e13"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-32bab221b13f5525e0fd6f06.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","LR5 improvement 2026-12-11: the art. 14 exceptions (p-14934ed1853f7af5150a274c, p-0397a79e945492870dc25f2a; art. 6, § 1, 10°, c) in p-b02ac756b6b83d0db22bbfa4) were added: the art. 13 dating, signing and attestation duty does not bind the art. 14 cases. The 24-hour notice regime is also recorded in lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb; the collective-agreement insertion routes that bypass arts. 11 and 12 are in lk-ffd0e074-058b-4a32-af04-7b59c8050628. Whether arts. 11 and 12 themselves are otherwise required is not stated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from work-rules-act-1965 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated remark was removed."]}
```

## lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf

- inputSha256: `65c6ea57400d192654f798d1ef5c98aa0b4a34658402f96d3f5168045fce4ef3`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-38184e3c1e59d60eb11b386a (context), unemployment-royal-decree-1991/p-630609f8f0500581af69a94f (cited), unemployment-royal-decree-1991/p-ad824186f22202cae0ad4d51 (context), unemployment-royal-decree-1991/p-91ca336f898d1309dc37b3c6 (cited), unemployment-royal-decree-1991/p-145af015f50c2b846f46d071 (cited), unemployment-royal-decree-1991/p-66a1ec8a420b5b91584dcf33 (context), unemployment-royal-decree-1991/p-a48d7b463b579f023ff88acf (cited), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-fc3a9502768c8b100693f879 (context), unemployment-royal-decree-1991/p-73df3713619ef354e1a36938 (context), unemployment-royal-decree-1991/p-4b3fd2bdf70af1226cbb3f35 (cited), unemployment-royal-decree-1991/p-b411e7b8c53a3c70aa0db990 (context), unemployment-ministerial-decree-1991/p-3654ebd1fdee8e8983b1961d (context), unemployment-ministerial-decree-1991/p-da09357910d233b4492d5997 (cited), unemployment-ministerial-decree-1991/p-8b6a0c31386ce5dd72746892 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf","kind":"definition","title":"Unemployment royal decree arts. 37, 38 and 41: working days count only if paid at least the minimum wage with social security deductions; days of temporary unemployment benefit are assimilated, except voluntary part-time (art. 108) days for full-time admission","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"de normale werkelijke arbeid en de meerprestaties zonder inhaalrust"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen inhaalrust;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-145af015f50c2b846f46d071","quote":"(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-4b3fd2bdf70af1226cbb3f35","quote":"De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"A/R x 6, waarbij\nA overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit\nR overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,\nen waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden."},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden."}],"actor":{"text":"Workers whose working days are counted for admission to unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"Normal actual work and overtime without compensatory rest count as work performances if paid at least the minimum wage binding the undertaking (set by law, regulation or collective agreement or, failing that, by custom) and subject to social security deductions including the unemployment sector.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assimilated days include compensatory rest days and days for which a temporary unemployment benefit under art. 27, 2°, a) was granted (art. 38, from 1 March 2026).","evidenceIds":["e4","e5","e9"]},{"text":"Work abroad counts only within the limits of bilateral and international treaties, and only if the worker, after the work abroad, completed periods of work as an employee under the Belgian scheme for at least three months.","evidenceIds":["e15"]},{"text":"The allowance an apprentice receives under an apprenticeship contract is not a wage that meets the minimum-wage condition (art. 37 § 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Days for which a benefit was granted under art. 108 (voluntary part-time worker's half benefits for temporary unemployment) do not count for admission as a full-time worker under art. 30.","evidenceIds":["e6","e10"]}],"timing":[{"text":"Art. 41 in this wording from 1 March 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Conversion into working days (ministerial decree of 26 November 1991, art. 7): an uninterrupted full-time employment during a full quarter counts for 78 working days; otherwise, for full-time work, days = A/R x 6 (A the days on which work was performed under art. 37, R the average weekly working time in days), with at most 78 a quarter on average; for part-time work, the hours divided by one sixth of the reference person's weekly hours, rounded up, with the same cap.","evidenceIds":["e12","e13","e14"]}],"limitations":["Research package rq-02c424b01aca8784044125388dc7007f (p-630609f8f0500581af69a94f, p-a48d7b463b579f023ff88acf). Context passages outside the package: p-91ca336f898d1309dc37b3c6 and p-145af015f50c2b846f46d071 (art. 38 and its amendment footnotes), p-4b3fd2bdf70af1226cbb3f35 (art. 108).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the conversion rule was read in the archived ministerial decree of 26 November 1991 (source unemployment-ministerial-decree-1991, art. 7; art. 8 doubles the result into half days for voluntary part-time workers) and is now recorded as a quantity. The special rules of arts. 9 to 13 of that decree were not recorded. For Flie, accurate paid-hours exports support working-day counts kept by payroll, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the three months of Belgian work must follow the work abroad."]}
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

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-90f6f82f-df56-4590-9650-c7e870e2037c)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-90f6f82f-df56-4590-9650-c7e870e2037c)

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

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-90f6f82f-df56-4590-9650-c7e870e2037c)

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

### vat-code-art-53 p-fcdb6e0f72954cda261128b9 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-913fbbb3f03d7512a8f70c40 (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
```

### vat-code-art-53 p-9c6d0e72f87b0086e89bbd48 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### vat-code-art-53 p-6e56090e44a1729b2f6b7b43 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 01.01.2025 [1. § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, 1° lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329). 2. De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025 (Art. 26, W 21.03.2024)]
```

### vat-code-art-53 p-e98394d3092186eec0c55e8e (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-f4bce07e4d4a1e9671870154 (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-357ac86d2ae359237d293e2f (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### unemployment-royal-decree-1991 p-3c0b92def43f006596ace872 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per kalendermaand niet overschrijden.
In afwijking van het vorige lid mag de PWA-werknemer per kalendermaand evenwel slechts ten hoogste 45 activiteitsuren verrichten die betrekking hebben op de activiteiten ten behoeve van natuurlijke personen, bedoeld in § 3, eerste lid, 1°, a) en/of c) en/of ten behoeve van de lokale overheden, bedoeld in § 3, eerste lid, 3°, en/of ten behoeve van verenigingen zonder winstoogmerk, andere dan onderwijsinstellingen, en andere niet-commerciële verenigingen bedoeld in § 3, eerste lid, 4°.
In afwijking van het eerste lid mag de PWA-werknemer die seizoens- en gelegenheidsgebonden activiteiten verricht in de land- en tuinbouwsector, bedoeld in § 3, eerste lid, 5°, ten hoogste 150 activiteitsuren per kalendermaand verrichten, waarvan ten hoogste 70 activiteitsuren die geen seizoens- en gelegenheidsgebonden activiteiten in de land- en tuinbouwsector zijn, waarvan ten hoogste 45 activiteitsuren die betrekking hebben op de activiteiten bedoeld in het vorige lid.
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld in de vorige leden.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
Art. 79bis_WAALS_GEWEST.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
```

### unemployment-royal-decree-1991 p-091f2ff427eb51c8ffb3598b (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
[7 6° ten behoeve van de personen bedoeld in 1° tot 4°, de activiteiten die een structuur, actief op het grondgebied van het betrokken PWA en geselecteerd in het kader van de door FOREm gelanceerde oproep tot het indienen van projecten in het kader van het proefproject "Territoire zéro chômeur de longue durée", voornemens is uit te voeren in het kader van het proefproject.]7
De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
```

### unemployment-royal-decree-1991 p-89d8ac88c232e05d48a5d32e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar [8 ...]8 niet overschrijden.
[8 ...]8
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld [8 in het vorige lid]8.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2021-12-22/21, art. 244, 304; Inwerkingtreding : 01-01-2022>
(6)<DWG 2022-12-21/67, art. 237, 314; Inwerkingtreding : 01-01-2023>
(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
(8)<BWG 2026-01-22/04, art. 2, 331; Inwerkingtreding : 01-01-2026>
Art. 79bis_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>
Art. 79bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 )
§ 1. [6 ...]6
§ 2. [6 ...]6
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
```

### unemployment-royal-decree-1991 p-95b2a045c1ace91ab0ac2159 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<DVR 2016-12-09/06, art. 25, 260; Inwerkingtreding : 18-01-2017>
(5)<DVR 2017-07-07/30, art. 57, 273; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-e6700de650fb39b7273ac7e5 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79bis.<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
```

### unemployment-royal-decree-1991 p-a647ea1a1e91a46448a73b9c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
De in deze paragraaf voorziene beslissingen worden genomen door een College van directeurs of hun plaatsvervangers, samengesteld uit drie leden die aangewezen worden door de Rijksdienst onder zijn ambtenaren die titularis zijn van de graad van directeur van het werkloosheidsbureau of titularis zijn van een graad van minstens rang 13, en worden met een aangetekend schrijven aan het agentschap ter kennis gebracht.
Het agentschap kan binnen een termijn van 30 kalenderdagen volgend op de ontvangst van de beslissing bij het beheerscomité beroep aantekenen. De termijn van 30 kalenderdagen is een vervaltermijn. Het beheerscomité beslist binnen een termijn van (zestig kalenderdagen) te rekenen vanaf de ontvangst van het beroepschrift.) <KB 2002-06-05/32, art. 1, 114; Inwerkingtreding : 28-06-2002, maar zie ook artikel 2 van KB 2002-06-05/32> <KB 2007-01-10/31, art. 2, 3°, 159; Inwerkingtreding : 22-01-2007; zie ook art. 3>
(§ 13. De Minister kan, op voorstel van het beheerscomité, de bedragen vermeld in § 8, eerste en derde lid, § 9, eerste lid en § 10, vierde lid, 3° elk jaar met ingang van 1 maart aanpassen, rekening houdende met de evolutie van het netto-inkomen uit laagbetaalde arbeid als loontrekkende tijdens het voorgaande kalenderjaar.
De PWA-werknemer is gerechtigd op het bedrag dat in toepassing van het vorig lid geldt op het tijdstip van de uitbetaling van de PWA-cheque door de uitbetalingsinstelling of dat geldt voor de maand waarvoor de verzekeringmaatschappij de toeslag bedoeld in § 10, vierde lid, 3°, betaalt.) <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BESL 2026-02-21/01, art. 1, 330; Inwerkingtreding : 01-03-2026>
(5)<BESL 2026-10-01/03, art. 1, 335; Inwerkingtreding : 01-09-2026>
Art. 79_DUITSTALIGE_GEMEENSCHAP.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994> § 1. [4 ...]4
§ 2. [4 Op een gebruikersformulier dat ter beschikking wordt gesteld door het plaatselijk werkgelegenheidsagentschap bedoeld in artikel 8, § 1, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, omschrijft de kandidaat-gebruiker de door de PWA-werknemer te verrichten activiteit die men niet aantreft in de reguliere arbeidscircuits en die in het Duitse taalgebied verricht wordt.
De kandidaat-gebruiker biedt het ingevulde gebruikersformulier ter validering aan bij het plaatselijk werkgelegenheidsagentschap bedoeld in het eerste lid [9 ...]9.
Het plaatselijk werkgelegenheidsagentschap valideert het gebruikersformulier [9 ...]9 indien de aangegeven activiteit overeenkomstig 79bis, § 3, verricht mag worden en bezorgt één exemplaar aan de gebruiker. Het plaatselijk werkgelegenheidsagentschap behoudt het tweede exemplaar. [9 ...]9
[9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, krijgt toegang tot een persoonlijke zone van een elektronisch portaal dat ter beschikking wordt gesteld door de Dienst voor arbeidsbemiddeling.]9
De kandidaat-gebruiker mag de activiteit slechts laten verrichten indien hij in het bezit is van een gevalideerd gebruikersformulier.
De [6 Gemeenschapsminister]6 bepaalt de inhoud en het model van het gebruikersformulier.]4
§ 3. [9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, kan PWA-cheques kopen als hij:
1° die PWA-cheques bestelt via zijn persoonlijke zone op het elektronische portaal. Hij maakt aan het plaatselijk werkgelegenheidsagentschap een bedrag over dat overeenstemt met het gewenste aantal PWA-cheques vermenigvuldigd met de aanschafprijs van een PWA-cheque;
```

### unemployment-royal-decree-1991 p-d13d23dfb8956ebdd57e2157 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
2° zich de PWA-cheques ter plaatse aanschaft bij het plaatselijk werkgelegenheidsagentschap.
De aanschafprijs van een PWA-cheque bedraagt 7,00 euro. Na advies van het beheerscomité van de Dienst voor arbeidsbemiddeling kan de Gemeenschapsminister dat bedrag aanpassen.
Met een PWA-cheque wordt één activiteitsuur betaald overeenkomstig § § 5 tot 6.
Een PWA-cheque staat op naam van de gebruiker die hem heeft gekocht en kan niet aan andere gebruikers worden overgedragen.]9
(§ 4. [9 Onverminderd de voorwaarden bepaald in de wet van 14 juli 1994 betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen en de uitvoeringsbesluiten ervan, worden de volgende personen beschouwd als werkzoekenden die activiteiten kunnen uitoefenen in het kader van het plaatselijk werkgelegenheidsagentschap overeenkomstig artikel 8, § 3, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor zover zij hun hoofdverblijfplaats in België hebben, niet langer onderworpen zijn aan de deeltijdse leerplicht en de wettelijke pensioenleeftijd niet hebben bereikt:
1° de werkzoekende die de leeftijd van 45 jaar nog niet heeft bereikt en al minstens één jaar als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven;
2° de werkzoekende die de leeftijd van 45 jaar heeft bereikt en al minstens zes maanden als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven.
In afwijking van het eerste lid kunnen werkzoekenden vanaf de eerste dag dat ze als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling zijn ingeschreven, activiteiten verrichten in het kader van het plaatselijk werkgelegenheidsagentschap, voor zover zij niet direct aan het werk kunnen op de primaire arbeidsmarkt en PWA-activiteiten zinvol kunnen zijn voor hun integratie op de arbeidsmarkt. Die werkzoekenden hebben een grote achterstand op de arbeidsmarkt door sociale of gezondheidsgerelateerde problemen of door een gebrek aan kwalificaties of taalkennis. In geval van sociale of gezondheidsgerelateerde problemen zijn ze bovendien niet in staat minstens halftijds te werken.
In afwijking van het eerste en het tweede lid mogen werklozen die als deeltijdse werknemers tewerkgesteld zijn en werklozen die het stelsel van werkloosheid met bedrijfstoeslag genieten of een aanvullende vergoeding voor ontslagen oudere grensarbeiders ontvangen, geen activiteit verrichten overeenkomstig dit artikel.
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de voorwaarden inzake de duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
De periodes bepaald in artikel 3, 1°, 2°, 3°, 6° en 9°, van het besluit van 28 september 2018 tot uitvoering van het decreet van 28 mei 2018 betreffende de AktiF- en AktiF PLUS-maatregel ter bevordering van de werkgelegenheid, worden gelijkgesteld met de in het eerste, tweede en vijfde lid vermelde duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
Het plaatselijk werkgelegenheidsagentschap bezorgt de PWA-arbeidsovereenkomst vermeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, vóór de aanvang van de prestaties, aan de werkzoekende die prestaties verricht in het kader van een plaatselijk werkgelegenheidsagentschap.
Het plaatselijk werkgelegenheidsagentschap bezorgt aan de PWA-werknemer maandelijks een prestatieformulier waaruit blijkt dat de PWA-werknemer aan de vereisten voldoet om activiteiten te verrichten met toepassing van dit artikel. Die activiteiten mogen alleen verricht worden door PWA-werknemers die in het bezit zijn van een geldig prestatieformulier. Een PWA-werknemer kan voor verschillende gebruikers werken.
Voor elk aangevangen activiteitsuur noteert de PWA-werknemer, vóór de aanvang van de prestaties, de datum, het uur en de naam of benaming van de gebruiker op zijn prestatieformulier.]9
(§ 4bis. [4 ...]4
§ 5. [9 Op het einde van elke maand vullen de gebruiker en de PWA-werknemer samen een attest in waaruit blijkt hoeveel aangevangen activiteitsuren de PWA-werknemer bij de gebruiker heeft verricht. Dat prestatieattest wordt opgemaakt in twee exemplaren en wordt ondertekend door beide partijen.
De gebruiker bewaart zijn exemplaar gedurende één jaar.
De PWA-werknemer dient zijn prestatieattesten samen met zijn prestatieformulier maandelijks in bij de Dienst voor arbeidsbemiddeling.
De Dienst voor arbeidsbemiddeling verklaart de door de PWA-werknemer ingediende activiteitsuren ongeldig, als betrokkene niet voldoet aan de voorwaarden vermeld in paragraaf 4 of als het aantal activiteitsuren hoger is dan de grenzen vermeld in artikel 79bis, § 4.
De Dienst voor arbeidsbemiddeling betaalt aan de PWA-werknemer maandelijks een bedrag van 6,00 euro per niet ongeldig verklaard activiteitsuur dat betrokkene heeft ingediend.]9
```

### unemployment-royal-decree-1991 p-cd5f4f8f8fbce15c7439fc8c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [9 De gebruiker heeft een PWA-tegoed dat gelijk is aan de som van de overeenkomstig § 3 aangekochte PWA-cheques, verminderd met de som van de overeenkomstig § 5 ingediende activiteitsuren die PWA-werknemers bij de gebruiker hebben verricht. De Dienst voor arbeidsbemiddeling trekt deze activiteitsuren maandelijks af van het PWA-tegoed van de gebruiker, waarbij de activiteitsuren eerst in mindering worden gebracht van de PWA-cheques die het langst geleden zijn aangekocht.
De gebruiker mag alleen activiteiten laten verrichten, als hij een positief saldo op zijn PWA-tegoed heeft. Als in een maand de door PWA-werknemers overeenkomstig § 5 ingediende, bij de gebruiker verrichte activiteitsuren het PWA-tegoed overschrijden, vordert de Dienst voor arbeidsbemiddeling het verschil, vermenigvuldigd met de in § 3, tweede lid, bepaalde aanschafprijs, terug van de gebruiker.
De gebruiker kan zijn resterende PWA-tegoed te allen tijde op verzoek en zonder opgave van redenen door de Dienst voor arbeidsbemiddeling laten terugbetalen. Het terug te betalen bedrag wordt berekend door het in het eerste lid omschreven PWA-tegoed te vermenigvuldigen met de betaalde aanschafprijs van de overeenkomstig § 3 aangekochte PWA-cheques.
In afwijking van het derde lid wordt het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt voor de PWA-cheques die aanleiding geven tot een fiscaal attest en waarvoor de terugbetaling na het kalenderjaar van de aankoop wordt gevraagd, berekend door de aanschafprijs te vermenigvuldigen met het verschil tussen 100% en het percentage bepaald in artikel 145/21, tweede lid, van het Wetboek van de Inkomstenbelastingen 1992. Het verschil tussen de aanschafprijs en het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt, wordt in dit geval aan het Waals Gewest betaald.]9
§ 7. [4 De Dienst voor arbeidsbemiddeling verklaart het gebruikersformulier van de gebruiker ongeldig als de gebruiker :
1° een activiteit laat verrichten die niet beantwoordt aan de activiteit vermeld op zijn overeenkomstig § 2 gevalideerd gebruikersformulier;
2° zijn verplichtingen niet nakomt die vastgelegd zijn in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst;
3° [9 het in paragraaf 5 vermelde maandelijkse prestatieattest niet binnen de gestelde termijn invult en ondertekent;]9
4° de in § 9, tweede lid, bedoelde tegemoetkoming in de verplaatsingskosten van de PWA-werknemer niet binnen de gestelde termijn uitbetaalt;
5° de tegemoetkoming in de verplaatsingskosten van de PWA-werknemer, vermeld in artikel 5 [9 ...]9 van het koninklijk besluit van 17 december 1999 betreffende de PWA-werknemers van wie het loon betaald wordt door de openbare centra voor maatschappelijk welzijn, niet binnen de gestelde termijn uitbetaalt;
[9 6° een negatief saldo op zijn PWA-tegoed heeft en geen gevolg geeft aan de in § 6, tweede lid, vermelde terugvordering door de Dienst voor arbeidsbemiddeling binnen een maand nadat hij daarvan schriftelijk in kennis is gesteld door de Dienst voor arbeidsbemiddeling.]9
In de gevallen vermeld in het eerste lid kan de gebruiker gedurende een periode van twaalf maanden geen activiteiten laten verrichten met toepassing van dit artikel. Tijdens die periode kan de gebruiker geen PWA-cheques aankopen en kan het plaatselijk werkgelegenheidsagentschap geen gebruikersformulier valideren dat door die gebruiker ingediend wordt.
De Dienst voor arbeidsbemiddeling bezorgt die beslissing binnen een termijn van dertig kalenderdagen aan de betrokken gebruikers.
Binnen een termijn van dertig kalenderdagen die ingaat vanaf de kennisneming van de beslissing, kan de betrokken gebruiker bij de Gemeenschapsminister beroep instellen tegen de beslissing van de Dienst voor arbeidsbemiddeling.
De Gemeenschapsminister neemt een beslissing en brengt die beslissing binnen twee maanden na ontvangst van het beroep ter kennis van de indiener van het beroep en van de Dienst voor arbeidsbemiddeling.
Indien de Gemeenschapsminister geen beslissing neemt binnen de termijn vermeld in het vijfde lid worden de straffen bepaald in het eerste en het tweede lid toegepast.
De activiteiten worden, wat de werkloze betreft, niet beschouwd als verricht in het kader van een plaatselijk werkgelegenheidsagentschap indien de werkloze te kwader trouw heeft gehandeld, inzonderheid als hij niet toegelaten activiteiten uitoefent.]4
§ 8. [9 De Dienst voor arbeidsbemiddeling bezorgt de gebruiker die een natuurlijke persoon is, elk jaar vóór 1 april een fiscaal attest waarin de bedragen worden vermeld die de gebruiker in het voorgaande kalenderjaar heeft gebruikt voor de aankoop van PWA-cheques overeenkomstig § 3.
[10 Van die bedragen worden de bedragen afgetrokken die de Dienst voor arbeidsbemiddeling aan de gebruikers heeft terugbetaald en die betrekking hebben op de PWA-cheques die in het vorige kalenderjaar overeenkomstig paragraaf 3 zijn aangekocht en waarvoor de terugbetaling overeenkomstig § 6, derde lid, ook in het vorige kalenderjaar heeft plaatsgevonden]10.
De Dienst voor arbeidsbemiddeling geeft de gegevens vermeld in de fiscale attesten elk jaar vóór 1 maart door aan de Federale Overheidsdienst Financiën.]9
```

### unemployment-royal-decree-1991 p-0cec444a09157796a2c4b234 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) [6 hulp bij toezicht op, opvang, begeleiding of ondersteuning van kinderen, zieken, ouderen of personen met ondersteuningsbehoefte;]6
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;
f) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5
2° [5 ...]5
3° [6 ten behoeve van het Ministerie, de instellingen van openbaar nut, het Parlement en de Sociaal-Economische Raad van de Duitstalige Gemeenschap, alsook ten behoeve van de lokale besturen van het Duitse taalgebied]6, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.
[5 ...]5
§ 4. [5 De activiteiten vermeld in het kader van het plaatselijk werkgelegenheidsagentschap mogen, voor de PWA-werknemer met [6 hoofdverblijfplaats]6 in het Duitse taalgebied, 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per maand niet overschrijden.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### special-act-institutional-reform-1980-08-08 p-e02b7174e90fe374a8ba8bc9 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 93.De wet van 21 juli 1971 betreffende de bevoegdheid en de werking van de Cultuurraden voor de Nederlandse Cultuurgemeenschap en voor de Franse Cultuurgemeenschap, met uitzondering van de artikelen 4 en 5, en de wet van 20 januari 1978 houdende organisatie van de vormen van internationale culturele samenwerking, in toepassing van artikel [1 127, § 1]1 , van de Grondwet, worden opgeheven.
----------
(1)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-10523f7b748b47e05a62ce8e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 94.(§ 1.) Onverminderd het bepaalde in artikel 83, § 2 en 3, blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang (hun Parlementen) en hun ((Regeringen)) die regels niet hebben gewijzigd of opgeheven. <W 1989-01-16/30, art. 67, § 2, 004; Inwerkingtreding : 1989-01-01> <<W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>> <W 2006-03-27/33, art. 2, C, 034; Inwerkingtreding : 21-04-2006>
[1 § 1bis. In afwijking van paragraaf 1 en uiterlijk tot 31 december 2019, blijven de instellingen die belast zijn met het administratief beheer en de uitbetaling van de gezinsbijslagen, tegen volledige vergoeding, belast met hun taken.
Zolang deze instellingen belast blijven met hun taken, kan noch een gemeenschap noch de Gemeenschappelijke Gemeenschapscommissie wijzigingen aan de essentiële elementen van dit administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de uitbetaling, in werking laten treden.
Tussen de inwerkingtreding van onderhavige paragraaf en het ogenblik dat alle gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie overeenkomstig het vierde lid instaan voor het administratief beheer en de uitbetalingen van de gezinsbijslagen, kunnen wijzigingen aangebracht worden aan de essentiële elementen van de modaliteiten van het administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de betaling van de gezinsbijslagen, gezamenlijk door de gemeenschappen en de gemeenschappelijke gemeenschapscommissie via een samenwerkingsakkoord na overleg met de in het eerste lid bedoelde instellingen. Deze wijzigingen zijn toepasselijk ten aanzien van de gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie die nog niet zelf instaan voor het administratief beheer en de uitbetaling.
Elke gemeenschap en de Gemeenschappelijke Gemeenschapscommissie staan vanaf 1 januari 2020, zelf of door middel van instellingen die zij oprichten of erkennen, volledig in voor het administratief beheer en de uitbetaling van de gezinsbijslagen. Een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie kan evenwel, elk wat haar betreft, beslissen om het administratief beheer en de uitbetaling van de gezinsbijslagen eerder te verzekeren door haarzelf of door instellingen die zij opricht of erkent. In dit geval notificeert de gemeenschap of de Gemeenschappelijke Gemeenschapscommissie deze beslissing aan de Federale Staat ten minste negen maanden vóór de overname. De overname gebeurt per 1 januari en ten vroegste op 1 januari 2016.
De gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie sluiten een samenwerkingsakkoord over de uitwisseling van gegevens of de centralisering ervan. In zoverre het samenwerkingsakkoord betrekking heeft op de periode vóór 1 januari 2020 is de federale overheid eveneens partij. Zolang dit samenwerkingsakkoord, niet afgesloten is, blijven de openbare instellingen bedoeld in het eerst lid instaan voor het administratief beheer van de uitwisseling en de centralisering van de gegevens.
In geval van toepassing van de derde zin van het vijfde lid, kan een koninklijk besluit, vastgesteld na overleg in de Ministerraad, bepalen welke overheidsinstelling het administratief beheer van de uitwisseling en de centralisering van de gegevens verderzet.]1
[2 § 1ter. In afwijking van § 1 en uiterlijk tot 31 december 2019, blijft de federale overheid belast, om tegen vergoeding, de persoonlijke aandelen van de rechthebbenden voor de prestaties die betrekking hebben op de bevoegdheden van de gemeenschappen op een geplafonneerde wijze te integreren in zijn maximumfactuur, behoudens wanneer één of meerdere gemeenschappen of de Gemeenschappelijke Gemeenschapscommissie het anders beslissen.
Wanneer een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie beslist om niet langer een beroep te doen op deze dienst, notificeert zij deze beslissing aan de federale overheid uiterlijk tien maanden op voorhand. Deze stopzetting gebeurt op 1 januari.
In 2014 zal deze beslissing echter genotificeerd kunnen worden aan de federale overheid tot 1 oktober.]2
(§ 2. Onverminderd het bepaalde in artikel 83, §§ 2 en 3, blijven de procedures, regelingen en feitelijke toestanden die bestaan op 1 januari 1989 voor iedere aangelegenheid bedoeld in artikel 92bis, §§ 2, 3 en 4, van kracht totdat een samenwerkingsakkoord voor die aangelegenheid is gesloten.
§ 3. De procedures bedoeld in artikel 32, §§ 1 tot 4, van de gewone wet van 9 augustus 1980 tot hervorming der instellingen, zijn van toepassing wanneer er een geschil ontstaat tengevolge van de uitlegging of de toepassing van § 2 van dit artikel. Bij gebreke van consensus in het Overlegcomité bedoeld in artikel 31 van dezelfde wet, worden de partijen geacht akkoord te gaan om hun geschil te laten beslechten door het rechtscollege bedoeld bij artikel 92bis, § 5.) <W 1989-01-16/30, art. 67, § 1, 004; Inwerkingtreding : 1989-01-01>
----------
(1)<W 2014-01-06/54, art. 44, 046; Inwerkingtreding : 01-07-2014>
(2)<W 2014-01-06/54, art. 45, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-a50af655735d41e6da80f3f0 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 95. Deze wet treedt in werking op 1 oktober 1980.
(TITEL VI. - OVERGANGSBEPALING.) <W 1988-08-08/30, art. 17, 002; Inwerkingtreding : 1988-08-23>
```

### unemployment-royal-decree-1991 p-9db4da0c8c6f2efbb0728340 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52.<KB 1992-10-02/30, art. 4, 011; Inwerkingtreding : 01-10-1992> § 1. (De werknemer die werkloos is of wordt ingevolge een ontslag in de zin van artikel 51, § 1, tweede lid, 2°, kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 en ten hoogste 26 weken.
§ 2. De werknemer die, binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1 of van artikel 52bis, § 1, genomen voor de datum van de nieuwe gebeurtenis opnieuw werkloos wordt in de zin van § 1, wordt uitgesloten van het genot van de uitkeringen gedurende ten minste 8 en ten hoogste 52 weken.) <KB 2000-06-29/32, art. 2, 089; Inwerkingtreding : 01-08-2000>
§ 3. De werknemer die van het genot van uitkeringen werd uitgesloten overeenkomstig § 2, verliest het recht op uitkeringen indien hij nogmaals werkloos wordt in de zin van § 1 binnen de twee jaar na de gebeurtenis die aanleiding heeft gegeven tot de toepassing van § 1 of van artikel 52bis, § 1.
[2 De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]2
[2 Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]2
----------
(1)<KB 2018-01-18/19, art. 2, 276; Inwerkingtreding : 19-02-2018>
(2)<W 2025-07-18/06, art. 117, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-bd23f0e5275d4015ed91024a (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52bis.<KB 2000-06-29/32, art. 3, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, ten gevolge van :
1° een werkverlating;
2° een werkweigering of het zich niet aanmelden bij een werkgever;
3° het zich niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding;
4° [2 de stopzetting of de mislukking van een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 6°;]2
(5° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1;
6° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
7° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002.)) <KB 2006-03-09/42, art. 3, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt.]1
[6 De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.]6
§ 2. De werknemer kan het recht op uitkeringen verliezen indien hij werkloos is of wordt ten gevolge van :
1° een werkverlating in de zin van artikel 51, § 1, tweede lid, 1°, met het opzet uitkeringen aan te vragen;
2° een werkweigering of het zich niet aanmelden bij een werkgever, in de zin van artikel 51, § 1, tweede lid, 3°, met het opzet uitkeringen te blijven genieten;
3° [2 de weigering deel te nemen of mee te werken aan een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 5°]2
(4° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1, in de zin van artikel 51, § 1, tweede lid, 7°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;
5° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005, in de zin van artikel 51, § 1, tweede lid, 8°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
6° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002, in de zin van artikel 51, § 1, tweede lid, 9°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten.)) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 7° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt, in de zin van artikel 51, § 1, tweede lid, 10°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
```

### unemployment-royal-decree-1991 p-bda56b4668a578b4f09f46c6 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
[5 8° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]5
De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van § 1 binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1, genomen voor de datum van de nieuwe gebeurtenis.
(De werknemer die gerechtigd is op of in aanmerking komt voor het brugpensioen en die beschikbaar moet zijn voor de algemene arbeidsmarkt verliest eveneens het recht op uitkeringen wanneer hij opnieuw werkloos wordt ingevolge de weigering van een passende dienstbetrekking in de zin van § 1, 2°, nadat reeds een beslissing werd genomen in toepassing van § 1, 2°, zonder dat daarbij artikel 53bis, § 1 werd toegepast, ongeacht de duur van de periode gelegen tussen de twee gebeurtenissen die aanleiding geven tot die beslissingen.) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006>
[6 De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]6
[6 Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]6
[4 § 3. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende 4 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, 11°.]4
----------
(1)<KB 2009-04-22/02, art. 20, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 4, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2018-01-18/19, art. 3, 276; Inwerkingtreding : 19-02-2018>
(4)<KB 2019-04-07/08, art. 2, 284; Inwerkingtreding : 29-04-2019>
(5)<KB 2019-05-06/04, art. 4, 286; Inwerkingtreding : 01-07-2019>
(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-6d035117cfc1fabf4bf70f88 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 53.[1 § 1. De beslissing genomen in toepassing van de artikelen 52 of 52bis door de directeur ingevolge een ontslag of werkverlating in de zin van artikel 51, heeft uitwerking vanaf de dag waarop het werkloosheidsbureau kennis kreeg van dit feit. In geval van ontslag of werkverlating gevolgd door een uitkeringsaanvraag, wordt de datum van de uitkeringsaanvraag beschouwd als de dag waarop het werkloosheidsbureau kennis kreeg van het feit.
De beslissing heeft echter maar uitwerking te rekenen vanaf de maandag die volgt op de afgifte ter post van de brief waarbij zij ter kennis gegeven wordt aan de werkloze, wanneer deze beslissing niet genomen is binnen een termijn van één maand en tien dagen die ingaat de dag volgend op deze waarop het werkloosheidsbureau kennis kreeg van het feit, of in geval van een feit gevolgd door een uitkeringsaanvraag, bedoeld in het eerste lid, de dag volgend op deze waarop het werkloosheidsbureau het volledig dossier ontving.
In afwachting van de beslissing bedoeld in de vorige leden, kan de directeur opdracht geven tot de schorsing van de betaling van de uitkeringen vanaf de voornoemde dag van uitwerking, indien de schorsing aan de uitbetalingsinstelling ter kennis wordt gegeven in de loop van de maand waarin het werkloosheidsbureau kennis heeft gekregen van de feiten en vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum". De schorsing wordt evenwel ambtshalve opgeheven indien er geen beslissing genomen is binnen de termijn bedoeld in het tweede lid.
In afwijking tot het derde lid, indien de schorsing niet is ter kennis gegeven vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum", gaat de schorsing in :
1° indien de kennisgeving plaatsvindt binnen de drie laatste werkdagen, die voorafgaan aan "de theoretische betaaldatum" : de eerste dag van de maand die volgt op de kennisgeving;
2° indien de kennisgeving plaatsvindt buiten de periode bedoeld in punt 1° : de eerste dag van de maand van de kennisgeving.
Voor de toepassing van het derde en vierde lid geldt het volgende :
1° "de theoretische betaaldatum" is de eerste kalenderdag van de maand die volgt op de maand van de kennisgeving van de beslissing. In voorkomend geval wordt deze dag vervangen door de dag waarop de vervroegde betaling is toegelaten in toepassing van artikel 161, vierde lid;
2° de termijn van drie werkdagen omvat alle dagen behalve de zaterdagen, zondagen, feestdagen en hun vervangingsdagen.
Wanneer de werkloze, die van mening is lichamelijk of mentaal niet of niet meer geschikt te zijn voor het uitoefenen van een bepaalde dienstbetrekking, in de zin van artikel 33 van het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering, opgeroepen wordt voor een medisch onderzoek in de zin van artikel 141, wordt de termijn van één maand en tien dagen verlengd met tien dagen. Indien het medisch onderzoek in toepassing van artikel 141, tweede lid, wordt uitgesteld, wordt de termijn van één maand en tien dagen ten belope van de duur van het uitstel verlengd.
Indien het verhoor van de werkloze wordt verdaagd, wordt de termijn van één maand en tien dagen op evenredige wijze verlengd.
De beslissing bedoeld in de voorgaande leden heeft evenwel ten vroegste uitwerking na het verstrijken van de periode van zes maanden bedoeld in artikel 55, 2° of 4°, of de periode van drie maanden bedoeld in artikel 131bis, § 4.
§ 2. De beslissing, genomen in toepassing van de artikelen 52 of 52bis door de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, heeft uitwerking vanaf de eerste dag van de vierde week volgend op de week waarin de gewestinstelling de beslissing meedeelt aan de werkloze en aan de Rijksdienst.
§ 3. Wanneer meerdere in dit artikel bedoelde beslissingen, terzelfder tijd moeten ingaan, wordt de totale duur van de uitsluiting bekomen door samentelling van de periodes van uitsluiting. Wanneer een periode van uitsluiting zou moeten ingaan tijdens een andere periode van uitsluiting, gaat ze in nadat deze laatste verstreken is.
De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting op grond van de artikelen 52 en 52bis.
In afwijking van het vorige lid wordt de verlenging met de ziekteperiode evenwel beperkt tot een periode van maximaal 3 jaar berekend van datum tot datum.
De gewestinstelling bedoeld in § 2 maakt in zijn beslissing die zij aan de werkloze meedeelt, melding van de principes vermeld in het eerste en het tweede lid.]1
----------
(1)<KB 2015-07-17/06, art. 3, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-3522d3b158d4ae868d796e01 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 51.<KB 2000-06-29/32, art. 1, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer die werkloos is of wordt wegens omstandigheden afhankelijk van zijn wil kan uitgesloten worden van het genot van de uitkeringen overeenkomstig de artikelen 52 tot 54.
Onder " werkloosheid wegens omstandigheden afhankelijk van de wil van de werknemer " wordt verstaan :
1° het verlaten van een passende dienstbetrekking zonder wettige reden;
2° het ontslag dat het redelijke gevolg is van een foutieve houding van de werknemer;
3° het zich zonder voldoende rechtvaardiging niet aanmelden bij een werkgever, indien de werkloze door de bevoegde Dienst voor Arbeidsbemiddeling opgeroepen werd zich bij de werkgever aan te melden, of de weigering van een passende dienstbetrekking;
4° het zich zonder voldoende rechtvaardiging niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding, indien de [7 volledig]7 werkloze door deze dienst werd opgeroepen om zich aan te melden;
5° [2 de weigering van de werkloze deel te nemen of mee te werken aan een individueel actieplan bedoeld in artikel 27, eerste lid, 14°, hem voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling;]2
6° [2 de stopzetting of de mislukking van het in 5° bedoelde individuele actieplan ten gevolge van een foutieve houding van de werkloze;]2
(7° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door de werkgever [1 ...]1 (, voor zover het aanbod geschiedt op grond van een reglementaire verplichting); <KB 2008-07-13/32, art. 1, 1°, 174; Inwerkingtreding : 01-01-2008>
8° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de wet van 23 december 2005 betreffende het generatiepact, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
9° (het feit als werknemer van 45 jaar of meer, zijn werkgever niet schriftelijk in gebreke te stellen wanneer deze geen outplacementbegeleiding heeft aangeboden in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002;)) <KB 2006-03-09/42, art. 1, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 14, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18> <KB 2008-07-13/32, art. 1, 2°, 174; Inwerkingtreding : 01-01-2008>
[1 10° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt;]1
[5 11° - het zich niet hebben ingeschreven als werkzoekende binnen een periode van twee maand te rekenen vanaf :
a) de dag waarop de werknemer gedurende de opzeggingstermijn minstens gedeeltelijk vrijgesteld werd van prestaties;
b) de dag van aanvang van de periode, gedekt door de vergoeding die in toepassing van artikel 46, § 1, eerste lid, 5° of 7°, als loon wordt beschouwd;]5
[6 12° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]6
De bepalingen inzake werkverlating en ontslag zijn niet van toepassing :
1° wanneer de werknemer vóór zijn uitkeringsaanvraag een nieuwe dienstbetrekking heeft uitgeoefend gedurende ten minste [4 dertien]4 weken;
2° [9 wanneer de werknemer een passende dienstbetrekking heeft verlaten en hem in toepassing van artikel 55, 2° of 4°, gedurende een periode van ten minste zes maanden geen uitkering werd toegekend]9, op voorwaarde dat de werknemer aantoont dat zijn voormalige werkgever niet bereid is hem opnieuw tewerk te stellen.
[1 ...]1.
```

### unemployment-royal-decree-1991 p-f160718850a5fbc60d2b2d9e (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
(Voor de toepassing van het tweede lid, 8° worden tewerkstellingsperiodes gelijkgesteld met een periode van inschrijving in de tewerkstellingscel.) <KB 2007-03-28/30, art. 14, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(In afwijking van het tweede lid, 9° [1 ...]1 wordt de werknemer niet beschouwd als werkloos afhankelijk van zijn wil indien hij het bewijs levert dat hij onmiddellijk na het einde van zijn arbeidsovereenkomst het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden, gerekend van datum tot datum.
Voor de toepassing van het vorige lid wordt verstaan onder :
1° nieuwe werkgever : iedere werkgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd;
2° opdrachtgever : iedere opdrachtgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd.) <KB 2007-03-28/30, art. 14, E), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(Achtste lid opgeheven) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
Voor de toepassing van het tweede lid, 7° en 9° [1 ...]1 wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding op kosten van de onderneming die minstens voldoet aan de normen van de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002, gesloten in de Nationale Arbeidsraad en algemeen verbindend verklaard bij koninklijk besluit van 20 september 2002.
[1 Voor de toepassing van het tweede lid, 10° wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding bedoeld in artikel 6 van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen.]1
Voor de toepassing van het tweede lid, 8° [1 en 10°, en het achtste]1 en het laatste lid wordt onder tewerkstellingscel verstaan de tewerkstellingscel zoals bedoeld in Titel IV, hoofdstuk 5, activerend beleid bij herstructureringen, van de wet van 23 december 2005 betreffende het generatiepact.
[5 De in het tweede lid, 11°, bedoelde periode van twee maanden wordt verlengd met het aantal dagen dat begrepen is in :
1° een werkhervatting als loontrekkende of in een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt;
2° een arbeidsongeschiktheid in de zin van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
3° een uitputting van betaalde vakantie waarop de werknemer aanspraak kan maken;
4° een voorlopige hechtenis of vrijheidsberoving.]5
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
[2 Een opleiding voorgesteld in de tewerkstellingscel, een beroepsopleiding [8 , de uitnodiging om deel te nemen aan een informatiesessie over de Samenlevingsdienst bedoeld in de wet van 15 mei 2024 tot invoering van een Samenlevingsdienst, door de bevoegde dienst voor arbeidsbemiddeling aan de jongere die, op het tijdstip van de uitnodiging, tussen de 18 en de 25 jaar oud is en is ingeschreven als werkzoekende sinds minstens 2 kalenderjaren]8 en een opleiding in een andere landstaal worden voor de toepassing van dit artikel gelijkgesteld met een betrekking.]2
§ 2. [3 Na advies van het beheerscomité bepaalt de Minister :
1° de criteria van de passende dienstbetrekking;
```

### unemployment-royal-decree-1991 p-022fba141e97389b000c39a9 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
2° de procedure welke door de Rijksdienst dient te worden gevolgd in geval van betwisting over de lichamelijke of mentale geschiktheid van de werknemer om een dienstbetrekking uit te oefenen.
De werknemer die geschikt wordt verklaard conform de procedure bedoeld in 2°, of conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instelling bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, wordt naargelang het geval beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 1° of 3°.
De werknemer die conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen als arbeidsgeschikt wordt beschouwd in de zin van artikel 60, wordt beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 7°.]3
----------
(1)<KB 2009-04-22/02, art. 19, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 3, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2015-07-17/06, art. 2, 242; Inwerkingtreding : 01-08-2015>
(4)<KB 2018-01-18/19, art. 1, 276; Inwerkingtreding : 19-02-2018>
(5)<KB 2019-04-07/08, art. 1, 284; Inwerkingtreding : 29-04-2019>
(6)<KB 2019-05-06/04, art. 3, 286; Inwerkingtreding : 01-07-2019>
(7)<KB 2022-09-18/01, art. 1, 307; Inwerkingtreding : 01-09-2022>
(8)<KB 2024-07-09/13, art. 1, 322; Inwerkingtreding : 02-08-2024>
(9)<W 2025-07-18/06, art. 116, 329; Inwerkingtreding : 01-03-2026>
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### programme-act-2025-07-18 p-4de7135462e293a6ead7e7a4 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 209. De jonge werknemer die is toegelaten tot het recht op inschakelingsuitkeringen vóór 1 maart 2026 en wiens einddatum van het recht op inschakelingsuitkeringen gelegen is na 30 juni 2025, behoudt zijn recht tot de einddatum zoals vastgesteld overeenkomstig artikel 63 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
Voor de jonge werknemer bedoeld in het eerste lid en in afwijking van dat lid, dooft het recht op inschakelingsuitkeringen uit ten laatste op 31 december 2025.
Wanneer voor de jonge werknemer bedoeld in het eerste lid, als gevolg van de toepassing van het tweede lid, de periode tussen de datum van de eerste toelating tot het recht op inschakelingsuitkeringen en de datum waarop het recht eindigt, minder dan 12 maanden bedraagt, dooft het recht evenwel uit 12 maanden na de datum van de eerste toelating.
```

### programme-act-2025-07-18 p-1cfe11039c3103b368e30d37 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 117. In artikel 52, § 3, van hetzelfde koninklijk besluit, vervangen bij koninklijk besluit van 2 oktober 1992 en gewijzigd bij koninklijk besluit van 18 januari 2018, worden de volgende wijzingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
2° het derde lid wordt vervangen als volgt:
"Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-04b99fcf9255da731af3644c (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 118. In artikel 52bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 2 oktober 1992, vervangen bij koninklijk besluit van 29 juni 2000, en laatstelijk gewijzigd bij koninklijk besluit van 6 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met drie leden die luiden als volgt:
"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.";
2° in paragraaf 2 wordt het vierde lid vervangen als volgt:
"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
3° in paragraaf 2 wordt het vijfde lid vervangen als volgt:
"Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-a987f09d0f8c94e4846be11d (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 119. In artikel 53bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 29 juni 2000 en gewijzigd bij koninklijk besluit van 17 juli 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is" ingevoegd tussen de woorden "artikel 51" en het woord "kan";
2° in paragraaf 2, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is," ingevoegd tussen de woorden "artikel 51" en het woord "kan".
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb)

```text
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
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (context by lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventue
[... 418 more characters]
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### nar-cao-108-temporary-work-coordinated p-1665b32ff343c23563a0ccf7 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor
uitzendarbeid bij eenzelfde gebruiker, die elk een looptijd van vierentwintig uur niet overschrijden, en die
elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag en/of door de gewone in-
activiteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers
waartoe de uitzendkracht behoort.
```

### nar-cao-108-temporary-work-coordinated p-a4066e06c352bcce4773202e (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 2. Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de
nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden bewezen
door de gebruiker.
[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume
bij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is
aan de aard van de opdracht.]1
Commentaar
Het begrip "gewone inactiviteitsdag", bedoeld in § 1, zoals het al is opgenomen in artikel 6 van de wet van 4
januari 1974 betreffende de feestdagen, heeft volgens het arrest van het Hof van Cassatie van 22 september 1980
betrekking op de inactiviteitsdagen die eigen zijn aan de arbeidsregeling die van toepassing is in de onderneming
of in een van de afdelingen van de onderneming, en niet op de gewone inactiviteitsdagen die eigen zijn aan de
arbeidsregeling die voor elke werknemer individueel geldt.
Afdeling II - Informatieverstrekking, raadpleging en betwistingen
Onderafdeling I - Gebruiker met een ondernemingsraad of een vakbondsafvaardiging
[Artikel 34
```

### nar-cao-108-temporary-work-coordinated p-37146261ce389e1db803172b (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk
semester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid.
1
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1).
cao 108/17. 24.07.2018
In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester
ter beschikking gesteld van de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vak-
bondsafvaardiging, ongeacht de concrete datum van het sociaal overleg:
1° Gedetailleerde informatie over het gebruik van opeenvolgende dagcontracten:
- Het aantal opeenvolgende dagcontracten in voorgaand semester
- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-
werkgesteld.
2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-
bruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld
worden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik
van opeenvolgende dagcontracten.
3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-
stentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per
schijf van opeenvolgende dagcontracten.
```

### nar-cao-108-temporary-work-coordinated p-e0a8e7dc3ebd6aace781b787 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 3. Indien het beroep op uitzendarbeid de bij de vorige paragraaf bedoelde globale termijn van achttien
maanden overschrijdt of de termijnen overschrijdt die krachtens de bij dezelfde paragraaf bedoelde pro-
cedure verkort zijn, moet de procedure bedoeld bij artikel 5, § 2 van deze overeenkomst worden nage-
leefd.
Voor de toepassing van die procedure is de in artikel 5 bedoelde werkgever de gebruiker.
Commentaar
Voor de toepassing van dit artikel dient in herinnering te worden gebracht :
- eensdeels dat, overeenkomstig artikel 21 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de uitzendbureaus
alleen dan uitzendkrachten ter beschikking van gebruikers mogen stellen en deze alleen dan uitzendkrachten
mogen tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 van die wet bedoelde of
toegelaten tijdelijke arbeid;
- anderdeels dat, wanneer een beroep wordt gedaan op uitzendarbeid om te beantwoorden aan een tijdelijke
vermeerdering van werk voor een periode die zes maanden, mogelijk te verlengen met twaalf maanden,
overschrijdt, de procedure van artikel 5, § 2 van deze overeenkomst van toepassing is.
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met twaalf maanden is
ingegeven door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van
zes maanden tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling
uitzendarbeid voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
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

### unemployment-royal-decree-1991 p-38184e3c1e59d60eb11b386a (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 36sexies.[1 De werkzoekende van wie het recht op inschakelingsuitkeringen in toepassing van artikel 63 is vervallen, krijgt recht op beschermingsuitkeringen als hij ten laatste op het moment waarop het recht op inschakelingsuitkeringen vervalt, voldoet aan de volgende voorwaarden :
1° hij heeft een specifiek of aangepast begeleidingstraject gevolgd zoals vermeld in artikel 58, § 1, derde lid, 1° of 2°, met minstens een functionele balans, evenals acties, indien nodig intensieve acties, gericht op het verminderen van de impact van de factoren die de integratie op de arbeidsmarkt belemmeren of op het bevorderen van de socioprofessionele inschakeling;
2° hij werd in de loop of na afloop van het traject bedoeld in 1°, geïdentificeerd en erkend als niet-toeleidbare werkzoekende in de zin van artikel 27, 19°;
3° hij werkt op een positieve manier mee aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.
In afwijking van artikel 42, kan de werkzoekende bedoeld in het eerste lid na een onderbreking van de vergoeding opnieuw recht hebben op beschermingsuitkeringen als op het moment van de uitkeringsaanvraag de volgende voorwaarden zijn vervuld :
1° hij heeft in de periode van drie jaar vóór zijn uitkeringsaanvraag minstens één beschermingsuitkering gekregen;
2° hij voldoet opnieuw aan de voorwaarden in het eerste lid, 1° tot 3°;
3° hij werd niet eerder uitgesloten van het recht op beschermingsuitkeringen in toepassing van artikel 63bis, tweede lid, 2°.]1
----------
(1)<KB 2019-05-06/04, art. 2, 286; Inwerkingtreding : 01-07-2019>
Art. 36sexies_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 56, 273; Inwerkingtreding : 01-01-2018>
Art. 36sexies_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 28, 268; Inwerkingtreding : 01-07-2017>
Art. 36sexies_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2016-04-25/10, art. 34,1°, 252; Inwerkingtreding : 01-07-2016>
Art. 36sexies_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2018>
Onderafdeling 3. - Arbeids- en gelijkgestelde dagen.
```

### unemployment-royal-decree-1991 p-630609f8f0500581af69a94f (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 37.§ 1. (Voor de toepassing van [7 dit besluit]7 worden als arbeidsprestaties in aanmerking genomen de normale werkelijke arbeid en de meerprestaties zonder inhaalrust verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming waarvoor gelijktijdig :
) <KB 2001-06-10/60, art. 62, 097; Inwerkingtreding : 01-01-2003>
1° een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;
2° op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht.
[1 Als de loon- en arbeidstijdgegevens op globale wijze per kwartaal worden meegedeeld aan de dienst bevoegd voor de inning van de bijdragen voor sociale zekerheid, en als de ligging van de arbeidsprestaties en het ermee overeenstemmend loon binnen een kwartaal niet kan worden vastgesteld, worden de arbeidsprestaties en het ermee overeenstemmend loon die gelegen zijn in het kwartaal waarin een referteperiode aanvangt en/of waarin de referteperiode eindigt, geacht gelegen te zijn in de referteperiode.]1
[6 ...]6
Na advies van het beheerscomité bepaalt de Minister:
1° volgens welke regelen de arbeidsprestaties in arbeidsdagen worden omgezet;
2° onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon wordt geregulariseerd;
3° (onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon niet kan worden geregulariseerd ingevolge het in gebreke blijven van de gewezen werkgever;) <KB 2007-03-01/31, art. 1, 161; Inwerkingtreding : 01-01-2006>
4° onder welke voorwaarden de inhoudingen voor de sociale zekerheid geacht worden te zijn verricht;
5° onder welke voorwaarden de regularisaties van bijdragen voor de sociale zekerheid, die nodig zijn wegens der ontoereikendheid of het ontbreken van de verschuldigde bijdragen, in aanmerking kunnen worden genomen.
§ 2. [4 De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[5 § 2/1. [7 ...]7]5
§ 3. [3 Voor de toepassing van de vorige paragrafen wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan § 1, 1°.]3
§ 4. In afwijking van § 1 komen de arbeidsprestaties van een diamantbewerker niet in aanmerking indien zij verricht werden in een werkplaats die niet is aangenomen overeenkomstig het koninklijk besluit van 17 april 1970 betreffende de aanneming van de werkplaatsen van de diamantnijverheid.
----------
(1)<KB 2012-07-23/01, art. 2, 206; Inwerkingtreding : 01-11-2012>
(2)<KB 2014-02-07/08, art. 2, 224; Inwerkingtreding : 01-04-2014>
(3)<KB 2014-07-01/09, art. 4, 237; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-ad824186f22202cae0ad4d51 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(4)<KB 2016-09-11/03, art. 2, 255; Inwerkingtreding : 01-10-2016>
(5)<KB 2018-12-12/04, art. 1, 282; Inwerkingtreding : 01-01-2019>
(6)<KB 2022-07-30/10, art. 2, 305; Inwerkingtreding : 01-10-2022>
(7)<W 2025-07-18/06, art. 107, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-91ca336f898d1309dc37b3c6 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38.§ 1. [7 Voor de toepassing van dit besluit worden met arbeidsdagen gelijkgesteld:
1° de dagen wettelijke vakantie en de dagen vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, indien ze aanleiding hebben gegeven tot betaling van vakantiegeld, alsook de dagen gedekt door vakantiegeld gelegen in een periode van volledige werkloosheid;
2° de feest- of vervangingsdagen waarvoor door de werkgever een loon werd betaald;
3° de dagen van arbeidsongeschiktheid met gewaarborgd loon tweede week en de dagen van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomsten nr. 12bis of nr. 13bis;
4° de dagen inhaalrust;
5° de niet gepresteerde dagen gelegen in een arbeidsovereenkomst en waarvoor een loon werd uitbetaald dat in toepassing van artikel 37, § 1, ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik en waarop de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht;
6° de dagen waarvoor de werknemer een moederschapsuitkering geniet, de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de arbeidswet van 16 maart 1971 of de dagen in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
7° de dagen staking, de dagen lock-out en de dagen tijdelijke werkloosheid ingevolge staking of lock-out;
8° de dagen van uitoefening van de functie van rechter in sociale zaken;
9° de dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen;
10° de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), werd toegekend.
De met arbeidsdagen gelijkgestelde dagen worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.]7
§ 2. [4 De dagen waarop de werknemer niet in staat is geweest zijn arbeid in het buitenland te verrichten ten gevolge van een situatie bedoeld in § 1, komen slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[6 § 2/1. [7 ...]7]6
[3 § 3. [7 ...]7]3
----------
(1)<KB 2010-08-18/17, art. 1, 193; Inwerkingtreding : 08-05-2007>
(2)<KB 2012-10-24/03, art. 1, 208; Inwerkingtreding : 01-11-2012>
(3)<KB 2014-07-08/13, art. 2, 233; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-09-11/03, art. 3, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-145af015f50c2b846f46d071 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(5)<KB 2017-10-08/07, art. 3, 270; Inwerkingtreding : 16-11-2017>
(6)<KB 2018-12-12/04, art. 2, 282; Inwerkingtreding : 01-01-2019>
(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-66a1ec8a420b5b91584dcf33 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 40.
<Opgeheven bij W 2025-07-18/06, art. 110, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-a48d7b463b579f023ff88acf (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 41.[1 In afwijking van artikel 38, komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>
Afdeling 2. - Vrijstelling van wachttijd.
```

### unemployment-royal-decree-1991 p-a1ce8706e68be2c9c2d54e9d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 42.[1 De werknemer die opnieuw uitkeringen aanvraagt als volledig werkloze, is vrijgesteld van de wachttijd en kan opnieuw toegelaten worden tot het stelsel waarin hij laatst werd vergoed, indien hij een uitkeringsaanvraag verricht tijdens de periode waarin hij recht op uitkeringen heeft in toepassing van artikel 63, § 2, of artikel 114, in voorkomend geval verlengd in toepassing van artikel 63, § 3, of artikel 116, §§ 1 en 2.]1
----------
(1)<W 2025-07-18/06, art. 112, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-fc3a9502768c8b100693f879 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38bis.
<Opgeheven bij W 2025-07-18/06, art. 109, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Overgang naar een andere uitkering.
```

### unemployment-royal-decree-1991 p-73df3713619ef354e1a36938 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 107. (De deeltijdse werknemer met behoud van rechten, niet bedoeld in artikel 106, kan in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid.) <KB 1995-11-22/31, art. 35, 051; Inwerkingtreding : 01-01-1996>
Het aantal uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 6) / S
Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,25 zonder 0,75 te bereiken, wordt het resultaat naar 0,50 afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,75, wordt het resultaat naar de hogere eenheid afgerond.
```

### unemployment-royal-decree-1991 p-4b3fd2bdf70af1226cbb3f35 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108. De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid.
Het aantal halve uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 12) / S
De decimale breuk van het bekomen resultaat wordt hetzij naar de hogere, hetzij naar de lagere eenheid afgerond, naargelang zij al dan niet 0,50 bereikt.
```

### unemployment-royal-decree-1991 p-b411e7b8c53a3c70aa0db990 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108bis.
<Opgeheven bij W 2025-07-18/06, art. 166, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Bijzondere bepalingen.
```

### unemployment-ministerial-decree-1991 p-3654ebd1fdee8e8983b1961d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 6.[1 De lijst van diploma's en getuigschriften en attesten bedoeld in [2 artikel 36, § 1, eerste lid, 2°, c)]2 van het koninklijk besluit, is opgenomen als bijlage bij dit besluit.]1
----------
(1)<MB 2015-09-23/06, art. 1, 107; Inwerkingtreding : 01-09-2015>
(2)<W 2025-07-18/06, art. 193, 134; Inwerkingtreding : 01-03-2026>
HOOFDSTUK V. - Bepalingen ter uitvoering van artikel 37 van het koninklijk besluit, betreffende de toelaatbaaheidsvoorwaarden.
Afdeling I. - Berekening van arbeidsdagen en gelijkgestelde dagen.
Onderafdeling I. - Algemene regelen.
```

### unemployment-ministerial-decree-1991 p-da09357910d233b4492d5997 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 7. (Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht.
In de gevallen niet bedoeld in het eerste lid wordt voor een voltijdse tewerkstelling het aantal arbeidsdagen bekomen door toepassing van de volgende formule :
A/R x 6, waarbij
A overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit
R overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,
en waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden.
Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon. Het bekomen quotiënt wordt afgerond naar de hogere eenheid. Het aldus bekomen aantal dagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Wordt toepassing gemaakt van de bepaling van artikel 37, § 1, tweede lid, van het koninklijk besluit, dan mag het aantal dagen dat in rekening wordt gebracht voor het kwartaal waarin de referteperiode aanvangt, niet meer bedragen dan het aantal dagen berekend vanaf de dag waarop de referteperiode aanvangt tot de laatste dag van het betreffende kwartaal, met uitsluiting van de zondagen.) <MB 2003-01-10/34, art. 1, 061; Inwerkingtreding : 01-07-2006>
Voor de toepassing van dit artikel wordt onder arbeidsuren verstaan de uren waarmee rekening werd gehouden voor de berekening van de bijdragen voor de sociale zekerheid, sector werkloosheid.
(Lid 4 opgeheven) <MB 2001-06-14/34, art. 1, 053; Inwerkingtreding : 01-01-2001>
```

### unemployment-ministerial-decree-1991 p-8b6a0c31386ce5dd72746892 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 8. <MB 2003-01-10/34, art. 2, 061; Inwerkingtreding : 01-07-2006> Voor de vrijwillig deeltijdse werknemer wordt het aantal halve arbeidsdagen bekomen door het aantal dagen berekend overeenkomstig deze afdeling te vermenigvuldigen met twee. Het aldus bekomen aantal halve arbeidsdagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Onderafdeling II. - Bijzondere regelen.
```

