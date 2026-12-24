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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-336aed9e-f962-4e2c-999a-349d58774457

- inputSha256: `7c9d00bf94518fd59b1c03e5612bece06806baa55af9cf60f7f75b96ca15c92e`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (context), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (cited), pc124-training-employment-cao-2021-12-16/p-4142a0de03cd6a59fdde64a0 (cited), pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (cited), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-3f063159390d374f01cede65 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-98a63e2446dcdc5d3c23560d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9d95da548d804d174a369613 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336aed9e-f962-4e2c-999a-349d58774457","kind":"obligation","title":"PC 124 training CAO 2021 arts. 39-40 (historical, 2021-2022): master-mentor must be a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma, and must organise the worker's training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"begeleiding, de opvolging en de opleiding van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"arbeider van de onderneming die als meester-"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"De geschoolde arbeider moet een door Constructiv"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"erkende pedagogische opleiding van een minimale"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"duur van 8 uur hebben gevolgd of een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"ervaringsbewijs of een pedagogisch diploma"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"De meester-mentor is verplicht alle"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"praktische en theoretische opleiding van de"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-4142a0de03cd6a59fdde64a0","quote":"functie van meester-mentor op zich nemen ingeval:"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-98a63e2446dcdc5d3c23560d","quote":"De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e20","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"The master-mentor: a qualified worker of the PC 124 company responsible for guiding, following up and training a worker in the master-mentor track.","evidenceIds":["e1","e2","e3","e18"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The master-mentor must have followed a pedagogical training of at least 8 hours recognised by Constructiv, or hold an experience certificate (validation of competences) or a teaching diploma, and must take all initiatives needed for the practical and theoretical training of the worker in his charge.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"The employer himself may act as master-mentor, if he meets the same conditions, where the company has no qualified worker meeting them or willing to take the role, or where the young worker is the company's first employee (art. 39 § 2, read from the original layout; the quote only shows the opening words).","evidenceIds":["e9"]}],"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022 (art. 75).","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Pedagogical training of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-7d04da4d86608d92cf6b479c (art. 39 § 1) and p-da070d52527e8f0f112e3eb7 (art. 40). Art. 39 § 2 (p-4142a0de03cd6a59fdde64a0) is context outside the package; its list of cases was read in pdftotext -layout output of the original PDF.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 39 § 1 and 40.","Extraction caveat: one line of art. 39 § 1 is garbled in the extraction (PDF page 15, line 56); the requirement that the mentor be a qualified worker ('geschoolde arbeider') is read from the following lines and the pdftotext layout output. The Gazette texts resolve it: the Dutch annex 1 of the binding royal decree reads 'wordt toevertrouw aan een geschoolde arbeider van de onderneming' (p-98a63e2446dcdc5d3c23560d, e18) and the French text 'est confiée à un ouvrier qualifié de l'entreprise' (p-b5037c94dde0c227edba13c9 of the French source, not quoted because the extraction damages the accented letters).","Successor 2023 rules: existing propositions lk-c31dec2d-91cf-478a-9747-2b3d679f0e55 (art. 47) and lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48) of the CAO of 26 June 2023.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor's qualification (8-hour course, validation title or diploma) is a training record that could be stored with the worker; Flie should not decide eligibility.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 39 § 1 is now also quoted from the Dutch Gazette annex (e18), which resolves the garbled line."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e20","e21","e22","e23","e24"]}]}}
```

## lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b

- inputSha256: `ecfc6b8868b0b122fe769313dd1bc6a1dd879f24ef4cb55a54dbdb9bf4615e95`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-97cf4ef9bf02cb59cfaae34f (cited), pc124-training-employment-cao-2021-12-16/p-ef9f186acb43d7a2ccb549b3 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b","kind":"financial","title":"PC 124 training CAO 2021 art. 48 (historical, 2021-2022): Constructiv premium of EUR 1,000 per year per master-mentor, paid at the earliest in the 13th month after the annex, pro rata on early departure, not cumulable with the risk-groups premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"premie die jaarlijks 1000 euro per meester-mentor"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"die een bedrijfsinterne opleiding op zich heeft"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"in de loop van de 13de maand volgend op het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"overeenkomst bedoelde bijlage. Deze premie is niet"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"risicogroepen bepaalde premie van € 1.000,00."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"van het aantal verstreken maanden van de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Artikel 48. Binnen de grenzen van de beschikbare"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"Deze premie wordt ten vroegste betaald in de loop van de 7de maand"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The employer receives from Constructiv a premium of EUR 1,000 per year per master-mentor who has provided in-company training.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Within the limits of Constructiv's available resources.","evidenceIds":["e10","e1"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 16 December 2021 on sustainable integration, reintegration and training of risk groups: the premium for the employer per young worker meeting art. 13 of that agreement whose art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the 7th month.","evidenceIds":["e5","e6","e7","e19","e20"]},{"text":"If the worker leaves early, the annual premium is calculated on the number of elapsed months of the mentor period agreed in the art. 42 annex.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Paid at the earliest in the course of the 13th month after the conclusion of the art. 42 annex; agreement in force 1 September 2021 to 31 December 2022, annexes surviving under art. 75.","evidenceIds":["e4","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 1,000 per year per master-mentor; pro rata by elapsed months on early departure.","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-97cf4ef9bf02cb59cfaae34f (art. 48).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 48.","The CAO of 16 December 2021 on risk groups (169183/CO/124) is archived as pc124-cao-2021-12-16-risk-groups (deposited text) and with its binding royal decree of 1 May 2022 (pc124-risk-groups-binding-royal-decree-2022-05-01); its art. 27 (p-72f270dfdf7203208cea3a5e, quoted in e19 and e20) grants the employer EUR 1,000 per young worker meeting art. 13 where the art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the course of the 7th month.","Successor 2023 rule: existing proposition lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4 (art. 55 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the premium is an employer receivable from Constructiv; the track start date and early departure date are the facts that drive it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e16, e17, e18): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; the risk-groups premium of art. 27 of 169183/CO/124 is now read and quoted (e19, e20) instead of being recorded as not archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e21"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). The premium for such a track is therefore still governed by this agreement when it falls due after 31 December 2022 (at the earliest in the 13th month after the annex).","evidenceIds":["e22","e23","e24","e25","e26"]}]}}
```

## lk-51c6054a-1ade-4048-b70d-b61128cc1b66

- inputSha256: `efab0d6098674416b89d6ea8b8408e78a028444dc1e2606478450650509bcccb`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-07d30d3877be51d2c053ee34 (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (cited), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited), pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (cited), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4dd1950edb2ecf2a1ca7dbe3 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-1e267c82eba7f15ff45852ea (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-39af250876e80decda994766 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-76a41a3a7130d26b0509b0a1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51c6054a-1ade-4048-b70d-b61128cc1b66","kind":"definition","title":"PC 124 training CAO 2021 arts. 37-38 (historical, 2021-2022): master-mentor track applies by agreement to workers who join, change or develop their trade (the full-time open-ended contract condition was struck retroactively from 1 September 2021 by the binding amending CAO of 12 May 2022), runs 12 months and needs at least 80 hours of in-company training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"instemming van de partijen, van toepassing op de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"die bij het bedrijf komen werken of die, op verzoek"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"van de werkgever, van beroep veranderen of van"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"beroep. Deze arbeiders moeten met een voltijdse"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"arbeidsovereenkomst voor onbepaalde duur"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"opleidingsuren in de onderneming bepaald in het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"gegeven door een meester-mentor in het kader van"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.\"."},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-39af250876e80decda994766","quote":"Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-4dd1950edb2ecf2a1ca7dbe3","quote":"(registratienummer : 170940/CO/124) te wijzigen."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e28","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e29","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employers and workers who join the company, change trade at the employer's request, whose trade evolves, or who want to grow towards better mastery of their trade.","evidenceIds":["e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The in-company training track with a master-mentor applies to them with the agreement of the parties; the track runs for 12 months from the date the annex to the employment contract is concluded, and the training programme sets the number of in-company training hours, which must reach at least 80 hours over those 12 months when the training is given by a master-mentor.","evidenceIds":["e1","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Participation requires the agreement of the parties.","evidenceIds":["e1"]}],"exceptions":[{"text":"As deposited (and as reproduced in annex 1 of the binding royal decree), art. 37 ended with the requirement that these workers be employed under a full-time employment contract of indefinite duration. The amending agreement of 12 May 2022 (174205/CO/124, annex 2 of the same royal decree) replaced art. 37 by a text without that sentence, in force from 1 September 2021, the start of the 2021 agreement; read together, the track had no contract-type condition in the binding text for the whole 2021-2022 period.","evidenceIds":["e4","e5","e16","e17","e18","e19"]}],"timing":[{"text":"12 months from the conclusion of the annex (art. 42); agreement in force 1 September 2021 to 31 December 2022, with annexes concluded in that period surviving (art. 75).","evidenceIds":["e6","e7","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e25","e26","e27","e28","e29"]}],"quantities":[{"text":"Track of 12 months; at least 80 hours of in-company training given by a master-mentor, by derogation from art. 20 § 2 (each programme in the company training plan lasts at least 4 and at most 140 hours).","evidenceIds":["e6","e9","e23"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-a39785f9b7637e4b03f8009e (art. 37) and p-8cfdaa60b914490ed133fda5 (art. 38 § 2); art. 38 § 1 (p-471f9886df5d2ccab04cbb5d) is context outside the package. Art. 38 § 2 derogates from art. 20 § 2 (p-16097ccd07911e2f09efefd0, quoted in e23): each programme in the company training plan lasts at least 4 and at most 140 hours; for the master-mentor track the training programme sets the in-company hours instead, with at least 80 hours over the 12 months.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 37, 38 and 20 § 2 and the replacement art. 37 of annex 2.","Successor 2023 rule: existing proposition lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3 (art. 46 of the CAO of 26 June 2023: 12 months, at least 80 hours); the 2023 scope article for the track was not compared here.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor track is a training status attached to a worker; under the replaced art. 37 it is not limited to full-time open-ended contracts; in-company training hours would be tracked against the 80-hour minimum.","Correction of 9 December 2026: this proposition previously stated the full-time open-ended contract as a condition, from the deposited text; the binding royal decree of 7 October 2022 (pc124-training-cao-2021-binding-royal-decree-2022-10-07) also declares binding the amending agreement of 12 May 2022 that replaced art. 37 retroactively without it. Whether the 2023 successor (lk-09753673) keeps or drops the condition was not compared.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 20 § 2, from which art. 38 § 2 derogates, is now stated and quoted (e23)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e24"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e25","e26","e27","e28","e29"]}]}}
```

## lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906

- inputSha256: `00434fabc7ba69da201b30aff80553669422d7805cc325aa78dfe8a6f44e42ad`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context), posting-act-2002/p-8174f568efdd6658a75468e5 (context), posting-act-2002/p-c1f67ce899a0c795fb0eb277 (cited), posting-act-2002/p-f4c8bf998245631c246f1b98 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906","kind":"obligation","title":"Posting Act 2002 art. 5 §§ 1 and 3: employer of a worker posted to Belgium must respect penally sanctioned Belgian laws and generally binding CAOs on working, wage and employment conditions; for work in the first 12 months of the actual posting (18 after a timely motivated notification), travel, meal and lodging allowances only for travel to or from the usual Belgian workplace or between workplaces; supplementary pensions excluded; after that, the wider § 2 rule applies","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"De werkgever die in Belgi"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in Belgi"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden."},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden."},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-c1f67ce899a0c795fb0eb277","quote":"De bepalingen van deze wet vormen geen beletsel voor de toepassing van arbeids-, loon- en tewerkstellingsvoorwaarden die gunstiger zijn voor de"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de daadwerkelijke duur van de detachering in Belgi"},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-c1f67ce899a0c795fb0eb277","quote":"<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"Employer that employs a posted worker in Belgium.","evidenceIds":["e1","e2"]},"action":{"text":"For the work performed in Belgium, complies with the working, wage and employment conditions laid down in Belgian statutory and regulatory provisions that carry criminal sanctions and in collective-agreement provisions declared generally binding by the King under the Act of 5 December 1968 (the § 1 set, which is the whole rule for work in the first twelve months of the actual posting, or the first eighteen months after a timely motivated notification under § 2).","evidenceIds":["e1","e2","e3","e11","e13"]},"conditions":[{"text":"Wage conditions mean the wages, benefits and allowances due under such penally sanctioned provisions and generally binding agreements, excluding contributions to supplementary pension schemes (§ 3).","evidenceIds":["e7"]}],"exceptions":[{"text":"For work performed in the first twelve months of the actual posting (or the first eighteen months after a timely motivated notification under § 2), generally binding agreement provisions on allowances or reimbursement of travel, meal and lodging costs for workers away from home count only for costs the posted worker incurs travelling to and from the usual workplace in Belgium, or when temporarily sent by the employer from that workplace to another workplace. The limitation derogates from § 1, first paragraph, only; § 2 does not repeat it.","evidenceIds":["e4","e5","e11","e13"]},{"text":"Generally binding agreement provisions on contributions to supplementary pension schemes are not working, wage and employment conditions for posted workers (§ 1); § 2 also excludes them after twelve (or eighteen) months.","evidenceIds":["e6","e12"]},{"text":"Long-term posting (§ 2, from 30 July 2020): for work performed after the actual posting in Belgium exceeds twelve months (eighteen after a timely motivated notification), the employer must comply with the working, wage and employment conditions in all Belgian statutory and regulatory provisions and generally binding agreement provisions, except the rules on procedures, formalities and conditions for concluding and terminating the employment contract (including the non-compete clause) and, for agreements, provisions on supplementary pension contributions; this rule is recorded in lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a. Negative scenario: for work in the fourteenth month of a posting for which no motivated notification was given, the § 1 set and its travel-allowance limitation are not the applicable rule.","evidenceIds":["e10","e11","e12","e13"]},{"text":"The Act does not prevent the application of conditions more favourable to the posted worker (art. 7).","evidenceIds":["e9"]}],"timing":[{"text":"Art. 5 in its current wording from the Act of 12 June 2020, in force 30 July 2020 (§ 2 last paragraph amended 2022).","evidenceIds":["e8"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-0dce7d590b38522112e11886 (art. 5); art. 7 (p-c1f67ce899a0c795fb0eb277) is context. Art. 5 § 1, fourth paragraph (the King may take other public-order measures) and art. 6/1 (posting allowances count as wages unless reimbursing actual costs; unclear allowances are treated wholly as cost reimbursement, p-8174f568efdd6658a75468e5, outside the package) are not separately proposed.","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","Consequence for PC 124: generally binding PC 124 agreements (for example the wage scales declared binding by royal decree of 10 April 2015 and the travel-cost agreement declared binding by royal decree of 6 September 2020) apply to workers posted to Belgian construction sites, within the § 1 limits during the first 12 months of the actual posting (18 after a timely motivated notification) and under § 2 after that; which PC 124 agreements are binding at a given date must be checked per agreement. The FPS Employment posting sheet for PC 124 (archived as fps-employment-posting-sheet-pc124-en) was not read for this proposition.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, foreign subcontractors' workers on a Belgian site are owed the Belgian minimum conditions; Flie can hold the evidence (time records, site) but does not compute or certify compliance.","LR5 improvement 2026-12-15: bounded the § 1 set and the travel, meal and lodging limitation to work in the first twelve months of the actual posting (eighteen after a timely motivated notification), and added the § 2 long-term posting rule as an exception with a negative scenario, cross-referring lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a (§ 2) and lk-506b6c2c-6180-44c1-8489-fe60bf28ba48 (PC 124 travel allowances). § 3 defines wage conditions for both §§ 1 and 2 by reference to penally sanctioned provisions and generally binding agreements; how that definition narrows the wage part of § 2 is not settled here and stays unknown. No typed relationship added: lk-735d44a9 is a parallel provision of the same article, not a prerequisite or derogation of § 1.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5, Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a

- inputSha256: `7fe5df1773dbfe8dbca7a74daa812fcd4fcbe177ac1a289b383c42bc8ab9dd5e`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a","kind":"deadline","title":"Posting Act 2002 art. 5 § 2: after 12 months of actual posting (18 months with a motivated notification before the end of month 12) nearly all Belgian employment law applies, except contract conclusion and termination rules, non-compete clauses and supplementary pensions","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Wanneer de daadwerkelijke duur van de detachering in Belgi"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de be"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen."},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de tewerkstellingsperiodes in Belgi"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren."},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"geacht te zijn be"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Employer of a worker posted to Belgium.","evidenceIds":["e2"]},"action":{"text":"For work performed after 12 months of actual posting in Belgium, complies (from 30 July 2020) with the working, wage and employment conditions in Belgian statutory and regulatory provisions and in generally binding collective agreements, except the rules on procedures, formalities and conditions for concluding and terminating the employment contract (including non-compete clauses) and, for agreements, provisions on supplementary pension contributions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"If the employer replaces a posted worker by another posted worker performing the same task at the same place, the Belgian employment periods of all workers concerned are added up; whether it is the same task at the same place takes into account the nature of the services, the work and the workplace address or addresses.","evidenceIds":["e5","e6","e10"]}],"exceptions":[{"text":"The 12-month rule does not apply for an additional six months from the first day of the 13th month if the employer or its agent gives the inspectors a motivated notification in time.","evidenceIds":["e7","e8"]},{"text":"For drivers in road-transport sector activities, the posting is deemed to end when the driver leaves Belgian territory in international transport, and such posting periods are not cumulated (inserted 2022).","evidenceIds":["e11"]}],"timing":[{"text":"Motivated notification before the end of the 12th month of the posted worker's employment (or on 30 July 2020 for postings then between 12 and 18 months); the King sets the form and content.","evidenceIds":["e9","e12"]}],"quantities":[{"text":"12 months; extension by 6 months to 18 months.","evidenceIds":["e2","e7"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-0dce7d590b38522112e11886 (art. 5 § 2).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The implementing royal decree on the notification is art. 4ter of the royal decree of 1 April 2007, inserted by the royal decree of 15 July 2020 from 30 July 2020 (lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f): identity, the last Limosa declaration number and the reasons, through FOD WASO's electronic form (Limosa-exempt employers: worker identity and the date the posting passes twelve months, by e-mail). How the 12 months are counted across interruptions is not stated beyond the replacement rule and was not researched.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, posting start dates per worker and per site/task would let the office see a posting approach 12 months; whether to notify the extension is the company's decision and is made outside Flie.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7b2e814c-591b-4a46-bced-9e38f8baa645

- inputSha256: `81e0511f7c3af53a53b3bc467ace7cbe3a93f0fd568c52292c8414d199fa30f6`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-c1f67ce899a0c795fb0eb277 (context), posting-act-2002/p-f4c8bf998245631c246f1b98 (cited), posting-act-2002/p-03860e821d471c882af66ff6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b2e814c-591b-4a46-bced-9e38f8baa645","kind":"obligation","title":"Posting Act 2002 art. 7/1: posting employers provide on request a copy of the employment contract or equivalent, currency and repatriation information, time records showing start, end and duration of daily work, and proof of wage payment, with a translation, until one year after the posting","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"De werkgevers moeten aan de ambtenaren aangewezen door de Koning, op hun verzoek, bezorgen :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"een kopie van de arbeidsovereenkomst van de gedetacheerde werknemer of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de informatie met betrekking tot de vreemde valuta die dienst doet als betaling van het loon"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd van de gedetacheerde werknemer aangeven;"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de betalingsbewijzen van de lonen van de gedetacheerde werknemer."},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"een vertaling bezorgen, hetzij in "},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"n van de landstalen, hetzij in het Engels"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"zijn de werkgevers ertoe gehouden gedurende een periode van "},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"n jaar aan de ambtenaren aangewezen door de Koning, op hun vraag, de documenten te bezorgen"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"kunnen op papieren drager of in elektronische vorm worden bezorgd."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"Het huidig artikel is niet van toepassing op de werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in Belgi"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"rekening houdende met de beperkte duur van hun activiteiten in Belgi"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 8, 004; Inwerkingtreding : 30-12-2016>"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-f4c8bf998245631c246f1b98","quote":"<W 2022-06-19/01, art. 10, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Employer of workers posted to Belgium.","evidenceIds":["e1"]},"action":{"text":"Provides to the inspectors designated by the King, at their request: a copy of the posted worker's employment contract or an equivalent document with the main aspects of the employment relationship (at least parties, employer's seat, work description, start date and any duration or end date, starting pay and other pay elements, payment method and frequency, normal daily or weekly working time); information on the foreign currency used for pay, cash or in-kind benefits linked to the posting and repatriation conditions; time records showing the start, end and duration of the posted worker's daily working time; and proof of payment of wages; plus a translation into a national language or English.","evidenceIds":["e1","e2","e14","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Documents may be supplied on paper or electronically.","evidenceIds":["e10"]}],"exceptions":[{"text":"The King may exempt employers, on conditions He sets, taking into account the limited duration or special nature of their activities in Belgium.","evidenceIds":["e12"]},{"text":"Not applicable to employers employing a driver in road-transport sector activities in Belgium (they fall under arts. 7/1/1 to 7/1/3).","evidenceIds":["e11"]}],"timing":[{"text":"On request during the posting and for one year after the employment of the posted workers in Belgium ends. Art. 7/1 inserted by the Act of 11 December 2016, in force 30 December 2016; § 1, 1° and § 6 from the Act of 19 June 2022 (in force 11 July 2022).","evidenceIds":["e8","e9","e13"]}],"quantities":[{"text":"One year after the posting.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-f4c8bf998245631c246f1b98 (art. 7/1).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The translation duty derogates from art. 36 of the Social Criminal Code. Infringements are investigated and sanctioned under the Social Criminal Code (art. 9/1). Exemption decrees under § 3 and the King's additions to the § 1 list were not checked.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, this is the clearest link to time recording: inspectors can ask a posting employer for records showing start, end and duration of each posted worker's daily working time, and for one year after the posting. A foreign subcontractor that uses Flie could export such records; Flie records attendance, not legal compliance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5

- inputSha256: `63cdc3501a3caca9f06dc532e7c67df9a616a8e6ff62bc55e8d1d08b86c3adbe`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c4d1b28b2b7abce02ecdf3bc (context), procurement-execution-rules-2013/p-25bb6a3e15f27d3a6791055e (cited), procurement-execution-rules-2013/p-6b2495e4770a37a2bfa81cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5","kind":"deadline","title":"Royal decree of 14 January 2013, art. 151: a change order in a public service contract is given in writing, an oral order counts as written if the service provider reports it to the leading official within forty-eight hours by registered or equivalent dated electronic sending and the authority does not refute it within three working days of receipt; a price change is proposed by the provider by registered or equivalent dated electronic sending within thirty days of the valid change orders; the provider continues the services without interruption","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de uitsluiting van iedere verlenging van de termijn."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authority (gives change orders) and service provider (reports oral orders, proposes price changes and continues the services) of a public service contract.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Each change order is given in writing; the service provider proposes any change of the contract price, by registered sending or by electronic sending that equally guarantees the exact date, within thirty days from the date on which the change orders were validly given; the provider must continue the services without interruption despite disputes about new prices.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"An oral order is treated as a written one only if the service provider reported it to the leading official within forty-eight hours by registered sending or by electronic sending that equally guarantees the exact date, and the contracting authority did not refute it within three working days from receipt of that letter.","evidenceIds":["e2","e3","e4"]},{"text":"The flat compensation of ten percent of the reduction applies only to fixed or minimum services, where the ordered changes lead to one or more settlements that together reduce the fixed or minimum quantities.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Forty-eight hours for the provider's report of an oral order; three working days for the authority's refutation; thirty days for the price proposal.","evidenceIds":["e2","e3","e5"]},{"text":"The ten-percent flat compensation (art. 151 § 5) was inserted by royal decree of 7 February 2014, in force 3 March 2014.","evidenceIds":["e11"]},{"text":"The written order, settlement or rider states either an extension of the performance period based on the higher contract amount and the nature of the changes and additional services, or the exclusion of any extension.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Flat compensation of ten percent of the reduction of the fixed or minimum quantities, whatever the final contract amount.","evidenceIds":["e9"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 151 only (change orders and price proposals)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: art. 151 only (change orders and price proposals)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 151. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd

- inputSha256: `fba141dee7d836f34b7eb49dccea35709e162af3ebbfccf345306cec5ba30f32`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2f8a6662101a1606299bc905 (context), procurement-execution-rules-2013/p-da70ac94711832271e868e02 (cited), procurement-execution-rules-2013/p-c26f44fcd0365f84ef34456b (cited), procurement-execution-rules-2013/p-331119b4c763d37c1ad1606e (context), procurement-execution-rules-2013/p-c47c54acaac189ebdb465ee6 (context), procurement-execution-rules-2013/p-15d3b25029a75c6db3342d78 (cited), procurement-execution-rules-2013/p-b6d2ee892029821a5abe586c (context), procurement-execution-rules-2013/p-a4478b77541cf4ed08354d09 (context), procurement-execution-rules-2013/p-9ca93f640e61b6bc56d8c66e (cited), procurement-execution-rules-2013/p-9e69923ad6181b2140023f09 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd","kind":"obligation","title":"Royal decree of 14 January 2013, arts. 157 and 158 (read with art. 33): the acceptance of a public service contract referred to in art. 156 is final unless the contract documents provide otherwise; where a performance bond was set, unless the contract documents provide otherwise it is released in one go after acceptance of all the services, ex officio, and the contracting authority grants release within fifteen days of the acceptance, failing which the service provider is entitled to interest or to the costs of maintaining the guarantee","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c26f44fcd0365f84ef34456b","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"Na deze termijn heeft de opdrachtnemer recht op de betaling :"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"Contracting authority of a public service contract: art. 157 refers to the acceptance of art. 156; art. 158 names no actor, but art. 33 (wording in force from 1 November 2023) makes the contracting authority release the bond and grant release (handlichting) to the depositary. The service provider is the beneficiary.","evidenceIds":["e1","e2","e4","e5"]},"action":{"text":"Unless the contract documents provide otherwise, the acceptance referred to in art. 156 is final. Unless the contract documents provide otherwise, the performance bond is released in one go (not in halves) after the acceptance of all the services (art. 158). Under art. 33, once the contracting authority accepts the acceptance, the bond is released in accordance with art. 158 even if the service provider made no request, and, to the extent the bond can be released, the authority grants release to the Deposit and Consignment Office, the public institution with a similar function, the credit institution or the insurance company, as the case may be, within fifteen days after the acceptance. After that term the provider is entitled either to interest calculated under art. 69, § 1 on the amounts deposited (for a deposit in cash or public funds; the request for return of the bond then counts as the claim for that interest) or to the costs incurred for maintaining the guarantee (for a collective guarantee or a guarantee by a credit institution or insurance company).","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"The release rules of art. 33 apply only to the extent a bond is set under art. 25 (art. 25, § 7); the contracting authority may not require a bond for public contracts and framework agreements awarded for less than EUR 50,000 (art. 25, § 6), and may decide under art. 25, § 1 not to require one.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The contract documents may provide otherwise for the finality of the acceptance and for the release of the bond (arts. 157 and 158). Art. 33 has no such clause; it is not among the provisions art. 9, §§ 1 to 3 makes non-derogable, so a derogation from it is limited by art. 9, § 4 (see limitations).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 157 in its present form was inserted by royal decree of 22 May 2014, in force 9 June 2014.","evidenceIds":["e3"]},{"text":"Release without request and the fifteen-day term of art. 33 are in the wording inserted by royal decree of 4 September 2023, art. 2, in force 1 November 2023; the term runs from the acceptance.","evidenceIds":["e5","e8"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","LR5 improvement 2026-12-15 (package lp-b42c97fc19cc0b35080e3866, both blind reviews, MODALITY): the record said only that the bond 'may be released at once' and named no actor. Art. 33 (passage p-15d3b25029a75c6db3342d78, wording of royal decree of 4 September 2023, in force 1 November 2023) refers to art. 158 and makes the release ex officio with a fifteen-day term for the contracting authority and interest or guarantee costs for the provider after that term; the 'kan ... ineens' of art. 158 is read, with art. 33, as release in one go rather than in halves, not as a discretion. Art. 25, §§ 6 and 7 (passage p-9ca93f640e61b6bc56d8c66e, in force 1 November 2023) added as the condition that a bond was set. Art. 33 is not listed in art. 9, §§ 1 to 3 (passages p-5c2d4a798845aba6825096cd and p-35bfbb6cc2a21ad20599fa07); under art. 9, § 4, first paragraph, other mandatory provisions may be derogated from only in duly justified cases where the special requirements of the contract make it necessary. Whether a given contract document validly derogates is not decided here. The parallel works rule is lk-a2b90934-7f67-4fc1-af51-888404f3636d (arts. 33 and 93); the interest rate of art. 69 is not stated here. Review withdrawn with this revision.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-11-01","evidenceIds":["e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 33, Art. 25, Art. 157, Art. 158. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c

- inputSha256: `a499e5405e88d876a8cbca721e27b5f650a03d16180decfd20fceaa732ac05f0`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2aeb1a2342c857e66d1a1ae1 (context), procurement-execution-rules-2013/p-47152112a3d24761f8767186 (cited), procurement-execution-rules-2013/p-913207692d3b1a497d88c18d (context), procurement-execution-rules-2013/p-f0d7ee391c254f93ad82a023 (context), procurement-execution-rules-2013/p-7120ed71c87143950988a6a3 (cited), procurement-execution-rules-2013/p-496b6325311adb36538eb9cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c","kind":"deadline","title":"Public works, payment procedure (royal decree of 14 January 2013, art. 95 as replaced from 1 January 2025, with the Report to the King on the 2013 version): for each part payment and for the balance the contractor submits a dated and signed claim (schuldvordering) based on a detailed statement of the works carried out; within a processing period of thirty days from receipt the contracting authority checks the statement, draws up a report of the works accepted for payment and the amount due, asks the contractor to invoice that amount within five days, and pays, provided it holds the regular invoice; sixty days apply for recognised healthcare providers' works; the period is suspended for days the contractor exceeds the five days and while the authority awaits the contractor's answer on its social or tax debts under the joint-liability rules","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"Zowel voor de betalingen in mindering als voor de betaling van het saldo of de eenmalige betaling van de opdrachtsom legt de aannemer een gedateerde en ondertekende schuldvordering over die steunt op een gedetailleerde staat van de gerealiseerde werken, welke volgens hem de gevraagde betalingen rechtvaardigen."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de hoeveelheden uitgevoerd op grond van de posten van de samenvattende opmeting;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de meerwerken uitgevoerd op schriftelijk bevel;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de opmaak van een proces-verbaal met vermelding van de werken die voor betaling zijn aanvaard en het bedrag dat volgens de aanbesteder verschuldigd is. De aanbesteder geeft de aannemer schriftelijk kennis van dit proces-verbaal en verzoekt hem binnen vijf dagen een factuur in te dienen voor het vermelde bedrag."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De aanbesteder verricht het nazicht en de betaling van het aan de aannemer verschuldigde bedrag binnen een behandelingstermijn van dertig dagen vanaf de datum waarop hij de schuldvordering en de gedetailleerde staat van de gerealiseerde werken bedoeld in paragraaf 1 heeft ontvangen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgestelde factuur beschikt, alsook over de andere, eventueel vereiste documenten."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de werken verbonden aan die specifieke activiteit."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"indien de ontvangstdatum van de schuldvordering niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de ontvangstdatum van de gedetailleerde staat van de gerealiseerde werken;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"van overschrijding van de termijn van vijf dagen die door paragraaf 2, 2"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"dat nodig is om het antwoord van de aannemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-7120ed71c87143950988a6a3","quote":"Paragraaf 1 verduidelijkt de inhoud van de gedetailleerde staat van de gerealiseerde werken die de gevraagde betalingen rechtvaardigt."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de realisatie van de werken."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"<KB 2024-08-12/15, art. 8, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contractor of a public works contract (claim and invoice); the contracting authority (check and payment).","evidenceIds":["e1","e5"]},"action":{"text":"The contractor submits a dated, signed claim with a detailed statement of the works carried out (for example executed quantities per item and extra works ordered in writing); the authority checks it, records the accepted works and amount in a report, asks for an invoice within five days and pays within the processing period.","evidenceIds":["e1","e2","e3","e4","e5","e11"]},"conditions":[{"text":"Payment requires the regular invoice and any other required documents.","evidenceIds":["e6"]}],"exceptions":[{"text":"Sixty days for contracts placed by contracting authorities that provide healthcare and are specifically recognised for that purpose, only for the works linked to that activity.","evidenceIds":["e7"]},{"text":"If the claim's receipt date is uncertain, thirty days run from receipt of the detailed statement; if the authority receives the claim before the works shown in the detailed statement are carried out, thirty days run from their realisation.","evidenceIds":["e8","e12"]}],"timing":[{"text":"Processing period (check and payment): thirty days from receipt of the claim and detailed statement.","evidenceIds":["e5"]},{"text":"Contractor invoices the accepted amount within five days of the request; days beyond five suspend the processing period, as do the days needed to obtain the contractor's answer about its social or tax debts under the joint-liability rules.","evidenceIds":["e4","e9","e10"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passage p-7120ed71c87143950988a6a3, Report to the King) and rq-417718a736298188739fce89596fa219 (P1-074; operative article p-47152112a3d24761f8767186). P1-074 proposed arts. 66, 67, 69, 70 and 95 together in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7; on 2026-12-09 that bundle was split so that each article is stated once: art. 95 is stated here. Arts. 66 and 67 (payment of the price, advances) stay in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7, art. 69 (interest) is in lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414 and art. 70 (slowing down or suspending) in lk-854df95f-61da-4218-9f13-0d588d100e15.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions, and under art. 6 § 4 art. 95 does not apply to contracts placed by public enterprises in the special sectors). Under art. 9 § 2 the contract documents may not derogate from the period of art. 95 §§ 3 and 4, except for a longer processing period that is expressly provided, objectively justified by the nature of the contract, never longer than sixty days and not manifestly unfair to the contractor; art. 9 § 3/1 has a separate regime for recognised healthcare authorities. Other parts of the article may be set aside only in duly justified cases (art. 9 § 4). Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The Report to the King describes the 2013 version (a verification period of up to thirty days followed by a payment period of thirty days for contracts concluded from 16 March 2013, sixty days before); art. 95 was replaced by the royal decree of 12 August 2024 with effect from 1 January 2025, and the operative text is followed here. Which contracts the 2025 version applies to (transitional rules) was not verified.","The joint-liability provisions referred to (art. 30bis and 30ter of the Act of 27 June 1969 and art. 55 of the Code of amicable and forced recovery) have their own propositions under REG-d2071c64.","For Flie: Flie's approved work-order, quantity and time records could feed an office draft of the detailed statement of works per period; the claim, invoice and their dates stay office documents outside the worker screens. Flie does not issue invoices or claims and makes no payment-term calculation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 95. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-28388bba-2953-4dc7-b656-8c16251850da

- inputSha256: `775ac72be7a7a28d49a0bbb739b3ccac3369b1df5453b863142c959a4dc63a79`
- dependencyDigests: `{"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11": "d2e356912c69668495c27aa0361e52c922d59542c4d9c06fcb676ca49fe52686"}`
- passages: procurement-execution-rules-2013/p-71a4e78024c2ddb7e704d21d (context), procurement-execution-rules-2013/p-c42aceffc9c7a63c965f8722 (cited), procurement-execution-rules-2013/p-b7728f4caaf9233b74c91698 (context), procurement-execution-rules-2013/p-79ed2856a266ed4661965719 (context), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (cited), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (context), procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context), procurement-execution-rules-2013/p-74f4dacf3cbe99cea51b5afe (cited), procurement-execution-rules-2013/p-2c637bd9a99e2b743ead9cc5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28388bba-2953-4dc7-b656-8c16251850da","kind":"financial","title":"Royal decree of 14 January 2013, art. 154: delay fines in a public service contract are 0.1 percent per day of delay of the value of the late services, capped at 7.5 percent, and the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; fines whose total stays under EUR 75 per contract are not charged; separate parts or phases count as separate contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te be"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authority of a public service contract, which charges fines to a service provider whose services are performed late.","evidenceIds":["e1"]},"action":{"text":"Charges fines for late performance at 0.1 percent per day of delay, up to seven and a half percent, of the value of all or part of the services performed with the same delay; the contract documents state the basis of calculation where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Where the performance period is an award criterion, the contract documents set the method of calculation of the fines for the services performed with the same delay and may raise the percentage to at most ten percent, in proportion to the relative importance of that criterion; if the contract documents do not state the method, the first paragraph applies.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Fines for late performance whose total amount does not reach EUR 75 per contract are not charged.","evidenceIds":["e6"]},{"text":"Where the contract consists of parts or phases, each with its own period and amount, each part is treated as a separate contract for the fines; where the documents give partial periods without making them binding, only the final period counts for the fines.","evidenceIds":["e7","e8"]},{"text":"Where the contract documents state that partial performance periods are binding, missing them is penalised by the special fines the contract documents provide for that purpose or, if there is no such provision, by fines calculated under the first paragraph of art. 154.","evidenceIds":["e9"]},{"text":"Refund of imposed delay fines (art. 50): the provider obtains a refund in whole or in part when it proves that the delay is wholly or partly due to the contracting authority or to the circumstances of art. 38/9 § 1 that arose before the contractual periods expired; and in part when the fines are out of proportion to the minor importance of the late services, which is deemed to be so where the value of the services not performed is below five percent of the total contract amount, provided the services performed can normally be used and the provider did everything to finish the late services as quickly as possible. A request for a refund must be made in writing, on pain of forfeiture, at the latest ninety days after payment of the invoice on which the fines were withheld (for service contracts).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"Fines run per day of delay.","evidenceIds":["e1"]}],"quantities":[{"text":"0.1 percent per day of delay, capped at 7.5 percent of the value of the late services; the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; no fines are charged where their total stays below EUR 75 per contract.","evidenceIds":["e1","e3","e6"]},{"text":"The value of the services is calculated on the original contract amount, taking account of the changes made but not of the price revisions referred to in art. 38/7 § 2, and of the reductions for lesser value under art. 71.","evidenceIds":["e5"]},{"text":"Value added tax is not taken into account in the calculation base of the delay fines referred to in art. 46 of the decree (art. 46/1, inserted by royal decree of 22 June 2017, in force 30 June 2017).","evidenceIds":["e10"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 154 only (delay fines)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10: reviewers (final reviews run-lr5-opus-b18d-a and -b) found the VAT exclusion, the art. 50 refund and the binding-partial-periods rule missing. Added from art. 46/1, art. 50 §§ 1 and 3, 2° and art. 154 sixth paragraph (quantity 3, exceptions 3 and 4). Art. 46/1 refers to the delay fines of art. 46; art. 154 sets the rate and base of the delay fines for service contracts and does not itself repeat the VAT exclusion, so its application to art. 154 fines is read from the common provisions and is not stated by art. 154. Art. 50 § 1, 1° adds statutory interest on refunded fines at the rate of art. 69 and § 2 applies the submission conditions of art. 38/15; neither is stated as a claim. Art. 46 (delay fines are due by the mere expiry of the period, without notice of default) is not stated here. The refund rules are also stated in lk-6218cd8e-aed6-48ef-94db-2efd92a59b11 (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb).","LR5 improvement 2026-12-16 (run-lr5-opus-w10-rt-imp): the DEPENDS_ON target lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb was split; the dependency now points at the art. 50 successor lk-6218cd8e-aed6-48ef-94db-2efd92a59b11. Graph retarget only; no claim changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor: art. 154 only (delay fines)."},{"type":"DEPENDS_ON","target":"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11","evidenceIds":["e11","e12","e13","e16"],"note":"Art. 50 refund of delay fines is stated in that record (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 154, Art. 46/1, Art. 50. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9

- inputSha256: `9fbe6b5ad0db55cd275930c1f2aa9df6c9c4a5706202259e3c1b6c7edb590eed`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (context), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (cited), procurement-execution-rules-2013/p-dd7b29189fe7b1fd1a325b20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78/1: in works contracts awarded by a contracting authority, subcontractors at any place in the chain must, in proportion to the part of the contract they perform, meet the legislation on the recognition of works contractors; for works contracts awarded by a public company the contract documents may impose this too; this does not affect the contractor's liability towards the authority under art. 12, § 1","actor":{"text":"Subcontractors at any place in the subcontracting chain of a works contract awarded by a contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"Meet the provisions of the legislation on the recognition of works contractors, in proportion to the part of the contract they perform. This does not affect the contractor's liability towards the contracting authority referred to in art. 12, § 1.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Works contracts awarded by a contracting authority.","evidenceIds":["e1"]}],"exceptions":[{"text":"Works contracts awarded by a public company: the duty applies only if the contract documents impose it.","evidenceIds":["e3"]}],"timing":[{"text":"Annotated as inserted by the royal decree of 22 June 2017, art. 39, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The recognition legislation itself (classes and categories of recognition) is not read here.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for art. 78/1 (recognition of subcontractors); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij de opdrachten voor werken geplaatst door een aanbestedende overheid"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"De onderhavige bepaling doet geen afbreuk aan in artikel 12"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 78/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 78/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3d25d48a-318e-47d3-a89c-49d79960ad74

- inputSha256: `cb3f275e84d89eff747a6a5e2bc986ef8ef230d2e5e33d2ff87872955c0c45dc`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-f9ccf6a71aa8d888c875406b (context), procurement-execution-rules-2013/p-c1b6929cb1ba59b36bcc07eb (cited), procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (cited), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d25d48a-318e-47d3-a89c-49d79960ad74","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78, § 3/1 (public works): on the contracting authority's first request the contractor transmits the data on hourly wages where the authority cannot consult them directly","actor":{"text":"The contractor (opdrachtnemer) of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Transmit the data on hourly wages to the contracting authority on its first request.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the contracting authority cannot consult the hourly wage data directly.","evidenceIds":["e1"]},{"text":"Art. 78, § 6: the article applies to all contractors and all persons who provide personnel, including those whose seat or domicile is in another State, whatever the nationality and residence of the personnel.","evidenceIds":["e3"]}],"timing":[{"text":"On first request. § 3/1 is annotated as inserted by the royal decree of 22 June 2017, art. 38, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e1","e2"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for § 3/1 (hourly wage data on request); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-c1b6929cb1ba59b36bcc07eb","quote":"De opdrachtnemer maakt, op eerste verzoek van de aanbesteder, de gegevens omtrent de uurlonen over, wanneer deze niet rechtstreeks kunnen geraadpleegd worden door de aanbesteder."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>"}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e1"],"note":"Atomic successor: art. 78, § 3/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 78. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-421fba92-f5ea-49ee-aa04-2da78dd91da1

- inputSha256: `a55993e35df3fd6e74c50c24578bfa11556eb258c14ad4cfe5aa71fcf03237b9`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (cited), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-421fba92-f5ea-49ee-aa04-2da78dd91da1","kind":"obligation","title":"Subcontractor data in fraud-sensitive sectors (royal decree of 14 January 2013, arts. 2, 25°, 5, 6 and 12/1): for a public contract within the decree's scope in a fraud-sensitive sector (and services performed on site under the authority's direct supervision) the contractor gives the authority, at the latest at the start of performance, the name, contact details and legal representatives of all subcontractors involved, whatever their share or position in the chain, as far as then known, and notifies without delay every change and new subcontractor throughout the contract; the decree does not apply to contracts estimated below EUR 30,000 unless the contract documents make its provisions applicable, art. 6, § 2 keeps art. 12/1 for the contract types art. 6, § 1 otherwise excludes, and the duty does not apply to contracts under the defence and security act; in other cases the authority may ask for the same data, and above the European thresholds the documents may require it in the form of the ESPD","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"fraudegevoelige sector"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractors performing public contracts in a fraud-sensitive sector.","evidenceIds":["e1","e6"]},"action":{"text":"Provide subcontractor identification data at the start of performance and notify every change or new subcontractor without delay.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to contracts in a fraud-sensitive sector as defined in art. 2, 25°: every works contract, and services contracts for activities under art. 35/1 of the Wage Protection Act of 12 April 1965 that fall under the joint liability for wage debts; and to on-site services under the authority's direct supervision.","evidenceIds":["e1","e2","e6","e7","e8"]},{"text":"Scope (arts. 5 and 6, as replaced by the royal decree of 22 June 2017, in force 30 June 2017 according to the consolidation note): without prejudice to art. 6, § 5, the decree, and so art. 12/1, does not apply to contracts whose estimated amount does not reach EUR 30,000; under art. 6, § 5 the contract documents may make provisions that are not mandatorily applicable apply to a given contract. Art. 6, § 2, second paragraph keeps art. 12/1 applicable to the contracts that art. 6, § 1, 1° to 8° otherwise excludes whatever their amount. How the EUR 30,000 rule combines with art. 6, § 2 for those contracts is not stated in the text read.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Related permissions of other actors, not exceptions to the contractor's duty: in other cases than those of the first paragraph the contracting authority may ask the contractor for the same data (third paragraph); above the European thresholds the contract documents may require the data in the form of the ESPD (fourth paragraph).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The duty of the first paragraph and the ESPD option of the fourth paragraph do not apply to contracts under the defence and security act.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest at the start of performance; changes without delay for the whole contract.","evidenceIds":["e1","e3"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-49626168acd18c7d4c043347, p-4189327186275384cdffaeff (art. 2, 25°, neighbouring definition outside the assigned list).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 2, 25° defines a contract in a fraud-sensitive sector as (a) a works contract or (b) a services contract for the activities of art. 35/1 of the Wage Protection Act under the joint liability for wage debts. Every public works contract within the decree's scope (arts. 5 and 6) is therefore covered; which service activities fall under (b) was not checked here. Art. 9 § 1, 2° lists art. 12/1 among the provisions the contract documents may not derogate from.","For Flie: Flie could export the list of subcontracting companies recorded for a site as an office aid; it must not present that list as complete or as a filing.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the decree's own scope rule was missing. A condition now quotes art. 5, second paragraph (no application to contracts estimated below EUR 30,000, without prejudice to art. 6, § 5) and art. 6, §§ 2 and 5 (art. 12/1 kept for the contracts of art. 6, § 1; contract documents may make provisions applicable), and the limitation 'every public works contract is covered' is narrowed to contracts within the decree's scope. The authority's request power and the ESPD option moved from exceptions to a condition marked as permissions of other actors, and the title names the defence and security exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12/1, Art. 2, Art. 5, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21

- inputSha256: `be2e27002f35e541b8ab031cacc40c0794ee42ec03bbeb73205d3777f43b4af5`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-99a72111c44daa4a54ba7bd8 (cited), procurement-execution-rules-2013/p-2ea08666f7360bded75ee32b (cited), procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-225c89d741b8e0b6d291bb9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21","kind":"obligation","title":"Royal decree of 14 January 2013, art. 42: products for a public contract may as a rule not be used before the leading official or delegate approves them; the contracting authority notifies approval or refusal within thirty days (sixty for laboratory tests) from receipt of the request, or a shorter term set by the contract documents, and an overrun by the authority extends the performance period by law without damages; previously approved products may still be rejected and the contractor replaces them immediately if defects appear before final acceptance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij v"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"dertig dagen;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55,"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) supplying products for a public contract, and the contracting authority (aanbesteder) inspecting them through the leading official or delegate.","evidenceIds":["e1","e2","e6"]},"action":{"text":"The contractor does not use products before approval, except where the rule allows otherwise, and immediately replaces previously approved products that a new examination shows to have defects or damage before final acceptance; the authority examines the products on the contractor's request and notifies approval or refusal within the set term.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"If the authority finds the product offered is not ready for inspection, the contractor's request counts as not made and must be renewed once the product is ready.","evidenceIds":["e13"]},{"text":"Products destroyed by the inspection are replaced by the contractor at its own cost.","evidenceIds":["e12"]}],"exceptions":[{"text":"The contract documents may set shorter approval terms.","evidenceIds":["e9"]},{"text":"For inspection outside Belgian territory the term is extended by the days needed for the inspectors' outward and return journey.","evidenceIds":["e11"]},{"text":"Under art. 41, second paragraph (since 30 June 2017), the contracting authority may waive the inspection in whole or in part where the contractor shows that the products were checked during their production by a conformity assessment body in accordance with art. 55 § 1 of the Act and the contract documents.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Approval or refusal is notified within thirty days, or sixty days where the inspection takes place in a laboratory, from the day the request is received.","evidenceIds":["e6","e7","e8"]},{"text":"If the authority overruns these terms, the performance period is extended accordingly by law, without any right to damages.","evidenceIds":["e10"]}],"quantities":[{"text":"Thirty days; sixty days for laboratory tests.","evidenceIds":["e7","e8"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 42 only (prior inspection of products), now including the contractor's immediate replacement duty of § 2.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The phrase 'in regel' (as a rule) is not given exceptions in art. 42 itself; art. 41, second paragraph, allows the authority to waive inspection (see exceptions); the replacement of defective products is without prejudice to arts. 64, 65 and 92, which were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): added the art. 41, second paragraph waiver of inspection (inserted by the royal decree of 22 June 2017, art. 22, in force 30 June 2017) as an exception, raised by both reviews."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e3","e7","e8"],"note":"Atomic successor: art. 42 only (prior inspection and approval of products)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 42, Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5cd85a72-6485-43b9-8cb6-f289c363fc46

- inputSha256: `6ee8fb6e50280a45e5fb1e322aa76bb1eab0ee3505122108eaf2e2038d8f4c53`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-fe3a368e6f1b061079d04b62 (context), procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (cited), procurement-execution-rules-2013/p-4477ef7fd71466da1de0d397 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cd85a72-6485-43b9-8cb6-f289c363fc46","kind":"obligation","title":"Royal decree of 14 January 2013, art. 17: subject to the statutory set-off rules, each public contract is performed separately from every other contract with the same contractor; difficulties on one contract never allow the contractor to change or delay another, and the contracting authority may not invoke them to suspend payments due under another contract; each lot is a separate contract for performance unless the contract documents provide otherwise","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) and contracting authority (aanbesteder) of public contracts within the decree's scope.","evidenceIds":["e2","e3"]},"action":{"text":"Performance of a given contract is independent of every other contract concluded with the same contractor: difficulties on one contract in no case allow the contractor to change or postpone performance of another contract, and the contracting authority equally may not invoke such difficulties to suspend payments due under another contract.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Where a contract has several lots, each lot is treated as a separate contract for performance, unless the contract documents provide otherwise.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to any application of the statutory set-off rules (wettelijke compensatieregels).","evidenceIds":["e1"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 17 only (separate performance of contracts and lots), now including the set-off reservation and the authority's reciprocal bar on suspending payments.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Which set-off rules apply and when are outside this article and were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 17 only (separate contracts and lots)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5f917b49-347c-4195-aa2e-119a4caab27d

- inputSha256: `c9337a155c9f43975848a4eb9d2b361a3553809ddbc7f9d1bda8b1a76f775c30`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-a1d3aed68ceddd1511203c79 (context), procurement-execution-rules-2013/p-74cb9c0b52ca19c382f9243c (cited), procurement-execution-rules-2013/p-cde0f181825a017783f22ac3 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f917b49-347c-4195-aa2e-119a4caab27d","kind":"deadline","title":"Royal decree of 14 January 2013, art. 147: the performance period of a public service contract is set in working days, in days, weeks or months, or from date to date; working days exclude Saturdays, Sundays, legal holidays, paid annual holidays and compensatory rest days; the provider's annual holiday closure days are not counted for periods in days, weeks or months unless the period was an award criterion; the period starts the day after conclusion of the contract or on the day of the order and includes the preparation time","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn wordt bepaald hetzij in werkdagen hetzij in dagen, -weken of -maanden of nog van datum tot datum."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"Wanneer de uitvoeringstermijn in werkdagen is gesteld, worden als zodanig niet beschouwd :"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"de zaterdagen, zondagen en wettelijke feestdagen;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald in een koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"worden de sluitingsdagen voor de jaarlijkse vakanties in de onderneming van de dienstverlener niet meegeteld, tenzij de uitvoeringstermijn een gunningscriterium van de opdracht vormde."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn vangt aan, al naargelang, ofwel op de dag volgend op de datum waarop de opdracht is gesloten, ofwel op de dag van de bestelling."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn omvat de tijd die nodig is voor de voorbereiding van de diensten, inzonderheid de eventuele voorafgaande technische keuringen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"Contracting authority and service provider of a public service contract, for the period within which the services must be performed (art. 147 names no actor).","evidenceIds":["e1","e6"]},"action":{"text":"The performance period is set in working days, in days, weeks or months, or from date to date; it starts on the day after the date on which the contract was concluded or on the day of the order, and includes the time needed to prepare the services, in particular any prior technical inspections.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Where the period is set in working days, Saturdays, Sundays and legal holidays, and the paid annual holidays and compensatory rest days set by a royal decree or a collective labour agreement made generally binding by royal decree, are not counted.","evidenceIds":["e2","e3","e4"]},{"text":"Where the period is set in days, weeks or months, the closure days for annual holidays in the service provider's company are not counted.","evidenceIds":["e5"]}],"exceptions":[{"text":"The provider's closure days for annual holidays are counted (not excluded) where the performance period was an award criterion of the contract.","evidenceIds":["e5"]}],"timing":[{"text":"The period starts, as the case may be, on the day after the date on which the contract was concluded or on the day of the order.","evidenceIds":["e6"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 147 only (the computation and start of the performance period)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Atomic successor: art. 147 only (the computation and start of the performance period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 147."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-training-employment-cao-2021-12-16 p-8cfdaa60b914490ed133fda5 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel 46. Dit dans le programme de formation visé à l'article 46.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-training-employment-cao-2021-12-16 p-7d04da4d86608d92cf6b479c (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 39. §1. De verantwoordelijkheid voor de Article 39. §1 er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
rfîë~-â""è~"~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 15
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 37 van deze overeenkomst l'ouvrier visé à l'article 37 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-training-employment-cao-2021-12-16 p-4142a0de03cd6a59fdde64a0 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1 er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-training-employment-cao-2021-12-16 p-da070d52527e8f0f112e3eb7 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Artikel 40. De meester-mentor is verplicht alle Article 40. Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-training-employment-cao-2021-12-16 p-054a5e0c9242b579be43934f (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Artikel 41. De werkgever ziet erop toe dat de Article 41. L'employeur veille à ce que le maître-
meester-mentor op dezelfde arbeidsplaats wordt mentor soit occupé sur le même lieu de travail que
tewerkgesteld als de arbeider waarvoor hij instaat. l'ouvrier dont il a la responsabilité. L'employeur est
De werkgever moet de meester-mentor die tenu de remplacer le maître-mentor qui est absent
gedurende een aaneengesloten periode van zes de l'entreprise pendant une période continue de
weken afwezig is, vervangen en Constructiv erover plus de 6 semaines et d'en informer Constructiv.
inlichten.
Afdeling 3. Bijlage bij de arbeidsovereenkomst Section 3. Annexe au contrat de travail
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-3f063159390d374f01cede65 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal opleidingsuren in de onderneming bepaald in het opleidingsprogramma bedoeld bij artikel 46. Dit aantal moet een minimum van 80 uur bereiken over de duur bedoeld bij § 1 als de opleiding wordt gegeven door een meester-mentor in het kader van een begeleidingstraject georganiseerd overeenkomstig de bepalingen van dit hoofdstuk V.
Afdeling 2. - De meester-mentor
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-98a63e2446dcdc5d3c23560d (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Art. 39. § 1. De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming die als meester-mentor van de in artikel 37 van deze overeenkomst bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv erkende pedagogische opleiding van een minimale duur van 8 uur hebben gevolgd of een ervaringsbewijs of een pedagogisch diploma hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9d95da548d804d174a369613 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst bedoelde werkgever, die voldoet aan de voorwaarden, bepaald in § 1, kan de functie van meester-mentor op zich nemen ingeval :
- de onderneming geen geschoolde arbeider heeft die voldoet aan de voorwaarden van § 1 of die de functie van meester-mentor op zich wenst te nemen;
- de jonge arbeider de eerste werknemer van de onderneming is.
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-97cf4ef9bf02cb59cfaae34f (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 48. Binnen de grenzen van de beschikbare Article 48. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1000 euro per meester-mentor d'une prime d'un montant annuel de 1.000,00 € par
die een bedrijfsinterne opleiding op zich heeft un maître-mentor qui a assuré une formation
genomen. Deze premie wordt ten vroegste betaald interne en entreprise. Cette prime est payée, au
in de loop van de 13de maand volgend op het plus tôt dans le courant du 13ème mois qui suit la
afsluiten van de bij artikel 42 van deze conclusion de l'annexe visée à l'article 42 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
16 december 2021 over duurzame cet du 16 décembre 2021 relative à l'insertion
beroepsintegratie, herintegratie en opleiding van durable, réinsertion et formation professionnelle
risicogroepen bepaalde premie van € 1.000,00. des groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
mentorperiode overeengekomen in de bij artikel 42 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 42 de cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-ef9f186acb43d7a2ccb549b3 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 49. § 1. Onverminderd de tussenkomsten Article 49. § 1er. Sans préjudice des interventions
bedoeld in de artikelen 30 en 31 van deze prévues aux articles 30 et 31 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 31, §2 in 31, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-training-employment-cao-2021-12-16 p-07d30d3877be51d2c053ee34 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Onder voorbehoud van de specifieke § 2. Sous réserve des dispositions spécifiques
bepalingen bedoeld in dit hoofdstuk 5 is deze prévues par ce Chapitre 5, ce régime de formation
bedrijfsinterne opleidingsregeling onderworpen aan interne en entreprise est soumis aux mêmes
dezelfde regels die van toepassing zijn op het règles qui s'appliquent au régime des formations
stelsel weekdagopleiding georganiseerd door en semaine organisé par le Chapitre 2 de ce titre.
hoofdstuk 2 van deze titel.
```

### pc124-training-employment-cao-2021-12-16 p-a39785f9b7637e4b03f8009e (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 37. Dit begeleidingstraject is, met Article 37. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier. Ces ouvriers
beroep. Deze arbeiders moeten met een voltijdse doivent être occupés dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur travail à temps plein conclu pour une durée
worden tewerkgesteld. indéterminée.
```

### pc124-training-employment-cao-2021-12-16 p-471f9886df5d2ccab04cbb5d (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 38. § 1. Het begeleidingstraject is van Article 38. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel42 van deze overeenkomst de travail visée à l'article 42 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-4dd1950edb2ecf2a1ca7dbe3 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 16 december 2021 - Organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 170940/CO/124) te wijzigen.
HOOFDSTUK II. - Vervanging van artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-1e267c82eba7f15ff45852ea (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :
"Art. 37. Dit begeleidingstraject is, met instemming van de partijen, van toepassing op de werkgevers bedoeld bij artikel 1 en op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.".
HOOFDSTUK III. - Slotbepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-39af250876e80decda994766 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 oktober 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-76a41a3a7130d26b0509b0a1 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-01-30&lg_txt=n&numac_search=2022205126 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 januari 2023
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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-837a39978a7c5635efc4e7da (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-training-employment-cao-2021-12-16 p-dcd28753feee47b36bf29cc4 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 20. § 1. Het opleidingsplan bepaalt, Article 20. § 1er. Tenant compte des besoins
rekening houdend met de collectieve noden van de collectifs de l'entreprise en matière de formation
onderneming op het vlak van de opleiding van de des ouvriers, le plan de formation détermine:
arbeiders:
• de in de onderneming uitgeoefende beroepen • les types de métiers ou de fonctions exercés
of functies waarvoor een nood aan opleiding dans l'entreprise, pour lesquels un besoin de
zich manifesteert; formation se manifeste;
• per beroep of functie, het aantal arbeiders dat • le nombre de travailleurs, par type de métier
betrokken is bij het opleidingsplan; ou de fonction, concernés par le plan de
formation;
• de programma's en het aantalopleidingsuren • les programmes et le nombre d'heures de for-
voor elk van de in het plan bedoelde beroepen mation pour chacun des métiers ou fonctions
Organisatieopleidings/tewerkstellingsstelsels- CAO -16/12/2021- CCT - Organisationrégimesformation/emploi- 8
• de ogenblikken, binnen de periode van één • les moments de la période annuelle prévus
jaar, waarop de verschillende pour l'application des divers programmes de
opleidingsprogramma's zullen plaatsvinden. formation.
```

### pc124-training-employment-cao-2021-12-16 p-16097ccd07911e2f09efefd0 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Elk opleidingsprogramma dat in het opleidings- § 2. Chaque programme de formation déterminé
plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée
minimaal4 uur en maximaal140 uur. minimale de 4 heures et une durée maximale de
140 heures.
```

### pc124-training-employment-cao-2021-12-16 p-f6266986032ed9b460f95ccf (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 3. Een opleidingsprogramma kan samengesteld § 3. Un programme de formation peut être
zijn uit verschillende modules van technische vor- composé de différents modules de formation
ming, algemene vorming en/of veiligheidsopleiding technique, de formation générale et/ou de
op voorwaarde dat die modules verband houden formation en matière de sécurité à la condition que
met de taken die in de onderneming worden uitge- ces modules se rapportent aux tâches qui sont
voerd. De verschillende opleidingsmodules mogen exécutées dans l'entreprise. Les différents
niet korter duren dan de minimale duur die § 2 modules de formation ne peuvent avoir une durée
voorschrijft. inférieure à la durée minimale prévue au § 2.
```

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### posting-act-2002 p-8174f568efdd6658a75468e5 (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906)

```text
Art. 6/1.[1 § 1. De toeslagen die rechtstreeks verbonden zijn aan de detachering, betaald door de werkgever aan de gedetacheerde werknemer, worden gezien als een onderdeel van de loonvoorwaarden voor zover zij niet worden betaald ter vergoeding van werkelijk in verband met de detachering gemaakte kosten, zoals reis-, maaltijd- of verblijfkosten.
Indien niet kan worden vastgesteld of de onderdelen van een toeslag die in verband met de detachering wordt uitgekeerd door de werkgever overeenkomstig het eerste lid, gelden als vergoeding voor daadwerkelijk in verband met de detachering gemaakte kosten of als elementen die deel uitmaken van het loon overeenkomstig het eerste lid, wordt het volledige bedrag van de bovengenoemde toeslag beschouwd als vergoeding van kosten.
§ 2. [2 ...]2]1
----------
(1)<Ingevoegd bij W 2020-06-12/05, art. 7, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 9, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-c1f67ce899a0c795fb0eb277 (cited by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7.De bepalingen van deze wet vormen geen beletsel voor de toepassing van arbeids-, loon- en tewerkstellingsvoorwaarden die gunstiger zijn voor de [1 gedetacheerde]1 werknemers.
----------
(1)<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-f4c8bf998245631c246f1b98 (cited by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7/1.[1 § 1. De werkgevers moeten aan de ambtenaren aangewezen door de Koning, op hun verzoek, bezorgen :
1° [2 een kopie van de arbeidsovereenkomst van de gedetacheerde werknemer of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie, waaronder minstens de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum en, in voorkomend geval, de duur of de einddatum van de arbeidsrelatie, het aanvangsbedrag en de overige bestanddelen van het loon waarop de werknemer recht heeft, de betalingswijze en frequentie van de betalingen van het loon, alsook de duur van de normale dagelijkse of wekelijkse arbeidstijd van de werknemer;]2
2° de informatie met betrekking tot de vreemde valuta die dienst doet als betaling van het loon, de voordelen in geld of in natura verbonden aan de tewerkstelling in het buitenland, de voorwaarden van de repatriëring van de gedetacheerde werknemer;
3° de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd van de gedetacheerde werknemer aangeven;
4° de betalingsbewijzen van de lonen van de gedetacheerde werknemer.
De Koning kan de lijst vermeld in deze paragraaf aanvullen.
§ 2. In afwijking van artikel 36 van het Sociaal Strafwetboek, moeten de werkgevers aan de ambtenaren aangewezen door de Koning, op hun verzoek, een vertaling bezorgen, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bepaald bij of krachtens paragraaf 1.
§ 3. De werkgevers kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in de paragrafen 1 en 2 te bezorgen.
§ 4. Na de tewerkstelling van de gedetacheerde werknemers in België zijn de werkgevers ertoe gehouden gedurende een periode van één jaar aan de ambtenaren aangewezen door de Koning, op hun vraag, de documenten te bezorgen bedoeld in de paragrafen 1 en 2.
§ 5. De documenten bedoeld in de paragrafen 1, 2 en 4 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 6. Het huidig artikel is niet van toepassing op de werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België.]2
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 8, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 10, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-03860e821d471c882af66ff6 (context by lk-7b2e814c-591b-4a46-bced-9e38f8baa645)

```text
Art. 7/1/1. [1 § 1. De werkgever, die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, heeft de verplichting om ervoor te zorgen dat de bestuurder, op papier of in elektronische vorm over de volgende documenten beschikt, en de bestuurder is verplicht om deze documenten te bewaren en ter beschikking te stellen wanneer daar bij een wegcontrole om wordt verzocht door de door de Koning aangewezen ambtenaren :
- een kopie van de detacheringsverklaring bedoeld in artikel 7/1/2;
- het bewijs dat de vervoersactiviteiten plaatsvinden in België;
- de tachograafgegevens en met name de landsymbolen van de Staten waar de bestuurder zich bevond tijdens internationaal wegvervoer of cabotage.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens.
Om zich ervan te vergewissen dat een bestuurder geacht wordt vervoersactiviteiten zoals bedoeld in artikel 4, 2° tot 4°, en 6° en 7°, te verrichten, kunnen de door de Koning aangewezen ambtenaren tijdens een wegcontrole zich enkel de documenten of gegevens bedoeld in het eerste lid, tweede en derde streepje, op papier of in elektronische vorm doen voorleggen, opsporen en onderzoeken.
§ 2. Na de detacheringsperiode is de werkgever verplicht om op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren en uiterlijk acht weken na de datum van dit verzoek, de volgende documenten te verstrekken:
- een kopie van de documenten bedoeld in paragraaf 1, eerste lid, tweede en derde streepje;
- een kopie van de arbeidsovereenkomst van de gedetacheerde bestuurder of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie, waaronder minstens de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum en in voorkomend geval de duur of de einddatum van de arbeidsrelatie, het aanvangsbedrag en de overige bestanddelen van het loon waarop de bestuurder recht heeft, de betalingswijze en frequentie van de betalingen van het loon, alsook de duur van de normale dagelijkse of wekelijkse arbeidstijd van de bestuurder;
- de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd aangeven van de gedetacheerde bestuurder met betrekking tot de detacheringsperiode;
- het betalingsbewijs van de lonen van de gedetacheerde bestuurder met betrekking tot de detacheringsperiode.
Zowel het verzoek van de door de Koning aangewezen ambtenaren als de te verstrekken documenten moeten via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, plaatsvinden. De voormelde ambtenaren hebben toegang tot de via deze verbonden openbare interface, door de werkgever meegedeelde gegevens. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de voorziene termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het tweede lid, gebeuren, indien de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, zowel het verzoek om documenten aan de werkgever van de door de Koning aangewezen ambtenaren, als het verstrekken van de documenten aan hen door de werkgever, per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 11, 006; Inwerkingtreding : 11-07-2022>
```

### procurement-execution-rules-2013 p-c4d1b28b2b7abce02ecdf3bc (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 150.De diensten die het voorwerp van de opdracht uitmaken worden aan controles onderworpen teneinde vast te stellen of zij beantwoorden aan de voorschriften van de opdrachtdocumenten.
Indien de opdrachtdocumenten hierin voorzien, deelt de dienstverlener aan de [3 aanbesteder]3 bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 de datum mede waarop de diensten kunnen gecontroleerd worden.
[1 ...]1
----------
(1)<KB 2014-05-22/03, art. 17, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### procurement-execution-rules-2013 p-25bb6a3e15f27d3a6791055e (cited by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 151.§ 1. Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven. Wordt nochtans met een geschreven bevel gelijkgesteld, het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de leidend ambtenaar melding heeft gemaakt en dat door de [3 aanbesteder]3 niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief.
De bevelen duiden de wijzigingen aan die aan de oorspronkelijke bepalingen van de opdracht dienen te worden aangebracht.
§ 2. De onvoorziene diensten die de dienstverlener moet uitvoeren, de voorziene diensten die wegvallen en alle andere wijzigingen worden berekend tegen de eenheidsprijzen van de offerte of, als er geen zijn bepaald, tegen overeen te komen eenheidsprijzen.
§ 3. Elke wijziging van de opdrachtprijs gebeurt in overleg tussen de partijen op basis van een voorstel dat door de dienstverlener bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven.
Als geen akkoord wordt bereikt over de nieuwe eenheidsprijzen, stelt de [3 aanbesteder]3 ze ambtshalve vast, met behoud van alle rechten van de dienstverlener.
De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten, ondanks de betwistingen waartoe het vaststellen van nieuwe prijzen aanleiding kan geven.
§ 4. In geval van bijkomende diensten of wijzigingen aan de voorziene diensten, vermeldt het geschreven bevel, de verrekening of de bijakte :
1° ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht en van de aard van de wijzigingen en de bijkomende diensten;
2° ofwel de uitsluiting van iedere verlenging van de termijn.
§ 5. [1 Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de [3 aanbesteder]3 leiden tot één of meer verrekeningen, waarvan het geheel een vermindering van de vaste of minimale hoeveelheden veroorzaakt, heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht.]1
----------
(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de dienstverlener
```

### procurement-execution-rules-2013 p-6b2495e4770a37a2bfa81cbd (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 152. De dienstverlener draagt de volle aansprakelijkheid voor de fouten en nalatigheden die in de verleende diensten voorkomen, inzonderheid in de studies, de berekeningen, de plannen of in alle andere ter uitvoering van de opdracht door hem voorgelegde stukken.
In de architectuur- en ingenieursopdrachten loopt de aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek vanaf de voorlopige oplevering van het geheel van de werken waarop de studieopdracht van de dienstverlener slaat.
```

### procurement-execution-rules-2013 p-2f8a6662101a1606299bc905 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 156.[1 Wanneer de volledige of gedeeltelijke beëindiging van de diensten werd vastgesteld overeenkomstig de regels van de opdrachtdocumenten en de aanbesteder in het bezit werd gesteld van de lijst van gepresteerde diensten of van de factuur, gaat hij over tot het nazicht en stelt hij de formaliteiten betreffende de oplevering, waarna hij de dienstverlener in kennis stelt van de resultaten hiervan. Het nazicht vindt in elk geval plaats binnen de behandelingstermijn bedoeld in artikel 160, eerste lid.
Wanneer de diensten beëindigd worden vóór of na deze datum, stelt de dienstverlener de leidend ambtenaar hiervan per aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt in kennis en vraagt hem tot de oplevering over te gaan.]1
----------
(1)<KB 2024-08-12/15, art. 13, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-da70ac94711832271e868e02 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 157.[1 Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief.]1
----------
(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-c26f44fcd0365f84ef34456b (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 158. Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven.
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-331119b4c763d37c1ad1606e (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 159.De prijs van de prestaties die tijdens een aan de dienstverlener te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8857)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de opdrachtnemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-c47c54acaac189ebdb465ee6 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 32.Behoudens andersluidende bepaling in de opdrachtdocumenten, indien de opdracht één of meer verlengingen omvat [1 als bedoeld in artikel 57, tweede lid, van de wet]1 of in artikel 33, § 2, van de wet defensie en veiligheid, al naargelang, wordt de borgtocht die voor de oorspronkelijke opdracht werd gesteld, van rechtswege overgedragen op de verlengde opdracht.
Het bedrag ervan kan eventueel worden aangepast overeenkomstig artikel 28.
----------
(1)<KB 2018-04-15/01, art. 10, 005; Inwerkingtreding : 28-04-2018>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-15d3b25029a75c6db3342d78 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33.[2 Indien de aanbesteder de voorlopige en/of definitieve oplevering aanvaardt, wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend.]2
In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas, aan de openbare instelling die een gelijkaardige functie vervult, aan de kredietinstelling of aan de verzekeringsonderneming, al naargelang. Na deze termijn heeft de opdrachtnemer recht op de betaling :
1° hetzij van een intrest, die in geval van storting in speciën of publieke fondsen, overeenkomstig artikel 69, § 1, wordt berekend op de neergelegde bedragen, eventueel verminderd met de gestorte intrest door de Deposito- en Consignatiekas of door een openbare instelling die een gelijkaardige functie vervult. De aanvraag tot teruggave van de borgtocht geldt in dat geval als schuldvordering voor de betaling van deze intrest;
2° hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>
```

### procurement-execution-rules-2013 p-b6d2ee892029821a5abe586c (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33/1. [1 In het afzonderlijk elektronisch formulier dat daartoe opgemaakt wordt door de Federale Overheidsdienst Beleid en Ondersteuning, vullen aanbesteders de velden betreffende de borgtocht in. Dit formulier moet ingevuld worden naar aanleiding van de in de artikelen 62, eerste lid, en 143, § 1, eerste lid, van de wet bedoelde aankondiging van gegunde opdracht, dan wel naar aanleiding van de in de artikelen 62, tweede lid, en 143, § 1, tweede lid, van de wet bedoelde vereenvoudigde aankondiging van gegunde opdracht.
De aanbesteders geven in het elektronisch formulier aan of een borgtocht vereist is en vermelden het bedrag hiervan.]1
----------
(1)<Ingevoegd bij KB 2023-09-04/06, art. 3, 006; Inwerkingtreding : 01-11-2023>
Afdeling 4. - Opdrachtdocumenten
Conforme uitvoering
```

### procurement-execution-rules-2013 p-a4478b77541cf4ed08354d09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 24.§ 1. De opdrachtnemer sluit de verzekeringen die zijn aansprakelijkheid inzake arbeidsongevallen dekken, alsook zijn burgerlijke aansprakelijkheid ten aanzien van derden bij de uitvoering van de opdracht.
De opdrachtnemer sluit ook alle andere verzekeringen die opgelegd zijn door de opdrachtdocumenten.
§ 2. Binnen een termijn van dertig dagen na het sluiten van de opdracht toont de opdrachtnemer aan dat hij deze verzekeringscontracten is aangegaan, aan de hand van een attest waaruit de door de opdrachtdocumenten vereiste omvang van de gewaarborgde aansprakelijkheid blijkt.
Op elk ogenblik tijdens de uitvoering van de opdracht legt de opdrachtnemer dit attest over, binnen een termijn van vijftien dagen na ontvangst van het verzoek van de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Borgtocht - Toepassingsgebied en bedrag
```

### procurement-execution-rules-2013 p-9ca93f640e61b6bc56d8c66e (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 25.[1 § 1. De borgtocht bedraagt vijf procent van de waarde van de opdracht. De aanbesteder kan echter beslissen om geen borgtocht te vragen of een lager percentage vaststellen. Indien hij beslist om geen borgtocht te vragen of een lager percentage vaststelt, neemt de aanbesteder een bepaling in die zin op in de opdrachtdocumenten.
§ 2. Voor opdrachten voor leveringen en diensten die geen totale prijs vermelden en behoudens andersluidende bepaling in de opdrachtdocumenten, stemt het bedrag dat vervolgens vermenigvuldigd moet worden met het in de eerste paragraaf bedoelde percentage, overeen met het geraamde maandelijkse bedrag van de opdracht vermenigvuldigd met zes.
§ 3. Voor raamovereenkomsten wordt de borgtocht, in voorkomend geval, gesteld per opdracht gebaseerd op de raamovereenkomst, overeenkomstig de paragrafen 1 en 2.
In afwijking van het eerste lid kan de aanbesteder, in geval van een raamovereenkomst met één opdrachtnemer, in de opdrachtdocumenten een globale borgstelling voorzien voor de raamovereenkomst. De globale borgtocht wordt vastgesteld op drie procent van het geraamde bedrag van de raamovereenkomst. De aanbesteder kan echter een lager percentage vaststellen. In dat geval neemt hij een bepaling in die zin op in de opdrachtdocumenten.
§ 4. Voor opdrachten in gedeelten wordt de borgtocht, wanneer die verplicht is, gesteld per uit te voeren gedeelte.
§ 5. De aldus bekomen bedragen worden naar het hogere tiental in euro afgerond. Ook de aanvullende bedragen in speciën van de gedeeltelijk in publieke fondsen gestelde borgtocht, alsmede de gedeeltelijke terugbetalingen overeenkomstig de voorwaarden van de opdracht, worden aldus afgerond.
§ 6. De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro.
§ 7. De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld.]1
----------
(1)<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>
Aard van de borgtocht
```

### procurement-execution-rules-2013 p-9e69923ad6181b2140023f09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 26. § 1 . Overeenkomstig de wets- en reglementsbepalingen ter zake kan de borgtocht op één van de volgende wijzen worden gesteld :
1° in speciën;
2° in publieke fondsen;
3° in de vorm van een gezamenlijke borgtocht;
4° via een waarborg toegestaan door een kredietinstelling die voldoet aan de voorschriften van de wetgeving op het statuut van en de controle op de kredietinstellingen of door een verzekeringsonderneming die voldoet aan de voorschriften van de wetgeving betreffende de controle der verzekeringsondernemingen en die toegelaten is tot tak 15 (borgtocht).
§ 2. De borgsteller kan aan het stellen van de borg geen andere voorwaarden verbinden dan die vermeld in dit besluit of in de opdrachtdocumenten.
Borgstelling en bewijs van de borgstelling
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd, lk-5f917b49-347c-4195-aa2e-119a4caab27d)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd, lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd, lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-2aeb1a2342c857e66d1a1ae1 (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 94.De prijs van de werken die tijdens een aan de aannemer te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8840)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de aannemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-47152112a3d24761f8767186 (cited by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 95.[1 § 1. Zowel voor de betalingen in mindering als voor de betaling van het saldo of de eenmalige betaling van de opdrachtsom legt de aannemer een gedateerde en ondertekende schuldvordering over die steunt op een gedetailleerde staat van de gerealiseerde werken, welke volgens hem de gevraagde betalingen rechtvaardigen.
Deze gedetailleerde staat kan omvatten :
1° de hoeveelheden uitgevoerd op grond van de posten van de samenvattende opmeting;
2° de hoeveelheden uitgevoerd boven de vermoedelijke hoeveelheden van de posten van de samenvattende opmeting;
3° de meerwerken uitgevoerd op schriftelijk bevel;
4° de werken uitgevoerd tegen de door de aannemer voorgestelde en door de aanbesteder nog niet aanvaarde eenheidsprijzen.
§ 2. Na ontvangst van elke schuldvordering doet de aanbesteder de volgende verrichtingen binnen de behandelingstermijn bedoeld in paragraaf 3, eerste lid:
1° het nazicht van de ingediende staat van de werken en het aanbrengen van eventuele verbeteringen in dit document. Wanneer er niet tussen de partijen overeengekomen prijzen in voorkomen, stelt de aanbesteder deze prijzen ambtshalve vast met behoud van alle rechten van de aannemer;
2° de opmaak van een proces-verbaal met vermelding van de werken die voor betaling zijn aanvaard en het bedrag dat volgens de aanbesteder verschuldigd is. De aanbesteder geeft de aannemer schriftelijk kennis van dit proces-verbaal en verzoekt hem binnen vijf dagen een factuur in te dienen voor het vermelde bedrag.
§ 3. De aanbesteder verricht het nazicht en de betaling van het aan de aannemer verschuldigde bedrag binnen een behandelingstermijn van dertig dagen vanaf de datum waarop hij de schuldvordering en de gedetailleerde staat van de gerealiseerde werken bedoeld in paragraaf 1 heeft ontvangen. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgestelde factuur beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de werken verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de schuldvordering niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de ontvangstdatum van de gedetailleerde staat van de gerealiseerde werken;
- indien de aanbesteder de schuldvordering ontvangt vóór de realisatie van de werken, vastgesteld door de gedetailleerde staat van de gerealiseerde werken, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de realisatie van de werken.
§ 4. De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn van vijf dagen die door paragraaf 2, 2°, aan de aannemer wordt verleend om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de aannemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 8, 008; Inwerkingtreding : 01-01-2025>
Afdeling 2.
```

### procurement-execution-rules-2013 p-913207692d3b1a497d88c18d (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Toepasselijke bepalingen<
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f0d7ee391c254f93ad82a023 (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 94. Deze bepaling neemt gedeeltelijk de tekst over van artikel 13, § 4, van de Algemene aannemingsvoorwaarden. Ze werd opgenomen in het specifieke gedeelte betreffende de opdrachten voor werken. Artikelen 126 en 159 van dit ontwerp bevatten voortaan immers een bepaling die de gevolgen van vertraging bij de uitvoering voor de herzieningsformule bij opdrachten voor leveringen en diensten regelt.
Betalingen
```

### procurement-execution-rules-2013 p-7120ed71c87143950988a6a3 (cited by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 95. Dit artikel neemt, in een aangepaste vorm, de inhoud over van artikel 15, § 1, van de Algemene aannemingsvoorwaarden, betreffende de betalingsmodaliteiten van de werken.
Paragraaf 1 verduidelijkt de inhoud van de gedetailleerde staat van de gerealiseerde werken die de gevraagde betalingen rechtvaardigt. De bepaling onder punt 1° verwijst naar de uitgevoerde hoeveelheden op grond van de posten van de samenvattende opmeting.
Paragraaf 2 is aangepast rekening houdende met artikel 4, § 3, a, iv), § 5 en § 6, van Richtlijn 2011/7/EU, volgens dewelke de voorafgaande verificatietermijn maximaal dertig dagen mag bedragen. Deze termijn kan nochtans worden verlengd op voorwaarde dat de opdrachtdocumenten (met inbegrip van de overeenkomst) daartoe een uitdrukkelijke bepaling bevatten en mits die verlenging jegens de aannemer geen kennelijke onbillijkheid behelst als bedoeld in artikel 9, § 2. Evenwel is niet voorzien in een sanctie waardoor de termijn zou vervallen. De verificatietermijn is dus niet bepaald op straffe van verval.
Volgens paragraaf 3 bedraagt de betalingstermijn maximaal zestig dagen voor de opdrachten gesloten vóór 16 maart 2013 en dertig dagen voor de opdrachten gesloten vanaf die datum.
Bij wijze van uitzondering en overeenkomstig artikel 4, § 4, van Richtlijn 2011/7/EU blijft de maximale betalingstermijn van zestig dagen behouden voor de aanbestedende overheden die gezondheidszorg verstrekken, zij het enkel voor de werken verbonden aan die specifieke activiteit. Deze uitzondering wordt in overweging 25 van de richtlijn als volgt verantwoord : " De situatie met betrekking tot betalingsachterstanden in de gezondheidszorg is in een groot aantal lidstaten bijzonder zorgwekkend. De stelsels van gezondheidszorg, die een essentieel onderdeel vormen van de sociale infrastructuur van Europa, zien zich naarmate de bevolking van Europa vergrijst, er meer van hen wordt verwacht en de geneeskunde zich steeds verder ontwikkelt, vaak gedwongen individuele behoeften en beschikbare financiële middelen met elkaar te verzoenen. Alle stelsels zien zich geconfronteerd met de uitdaging om in de gezondheidszorg op zodanige wijze prioriteiten vast te stellen dat er een evenwicht ontstaat tussen de behoeften van individuele patiënten en de financiële middelen die ter beschikking staan. Daarom moeten de lidstaten de overheidsorganisaties in de gezondheidssector een zekere mate van flexibiliteit kunnen bieden om aan hun verplichtingen te voldoen. Derhalve moet de lidstaten onder bepaalde voorwaarden worden toegestaan de wettelijke betalingstermijn tot maximaal 60 kalenderdagen te verlengen. Niettemin moeten de lidstaten alles in het werk stellen om te garanderen dat betalingen in de gezondheidssector binnen de wettelijke termijnen worden uitgevoerd. " .
Wat betreft de aanbestedende overheden die gezondheidszorg verstrekken, kan worden verwezen naar artikel 2, n), van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 2004 waarin dit begrip 'zorgverlener' wordt omschreven als " de beoefenaars van de geneeskunde (de kinesitherapeuten, de verpleegkundigen), de paramedische medewerkers, de verplegingsinrichtingen, de inrichtingen voor revalidatie en herscholing en de andere diensten en instellingen. Worden voor de toepassing van de artikelen 73bis en 142 gelijkgesteld met zorgverleners, de natuurlijke of rechtspersonen die hen tewerkstellen die de zorgverlening organiseren of die de inning van de door de verplichte verzekering voor geneeskundige verzorging verschuldigde bedragen organiseren. ".
In § 4, wordt een nieuwe bepaling toegevoegd volgens dewelke ook de verificatietermijn met het aantal dagen wordt verlengd dat nodig is om het antwoord van de aannemer te ontvangen, wanneer deze moet worden geïnterpelleerd over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in de regelgeving betreffende de hoofdelijke aansprakelijkheid van de aannemers.
Paragraaf 5 is een nieuwe bepaling dat de maximale betalingstermijn bepaalt ingeval voor een bepaald opdracht niet in een verificatie als bedoeld in paragraaf 2 zou zijn voorzien. Deze bepaling voorziet in de omzetting van artikel 4, § 3, a, i), ii) en iii), van Richtlijn 2011/7/EU.
Afdeling 2. - Aanvullende bepalingen promotieopdrachten van werken
Toepasselijke bepalingen
```

### procurement-execution-rules-2013 p-496b6325311adb36538eb9cc (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 96. Dit artikel is een nieuwe bepaling die, met het oog op de rechtszekerheid, de artikelen opsomt die niet toepasselijk zijn op de promotieopdrachten, gezien de bijzonderheden van dit soort opdrachten.
Het gaat respectievelijk om :
- artikel 25 betreffende de borgtocht;
- artikel 66 betreffende de algemene betalingsvoorwaarden;
- artikel 76, § 2, betreffende het bevel om de werken aan te vangen;
- de artikelen 86 en 87, betreffende de vertragingsboetes respectievelijk de ambtshalve maatregelen;
- van artikel 91, betreffende de terbeschikkingstelling van het bouwwerk;
- en artikel 95 betreffende de betaling van de werken.
Deze aspecten komen aan bod in de specifieke bepalingen van deze afdeling.
Wanneer de promotor bovendien eigenaar is van de gronden die als zate dienen voor het bouwwerk, zijn de artikelen 74, 77, eerste lid, en 90 niet van toepassing, die betrekking hebben op de toelatingen voor de uitvoering van de werken respectievelijk het ter beschikking stellen van gronden en de vondsten tijdens de werken.
Rechten van de partijen op de gronden
```

### procurement-execution-rules-2013 p-71a4e78024c2ddb7e704d21d (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 153.De diensten die niet beantwoorden aan de bepalingen en de voorwaarden van de opdracht of niet werden verleend overeenkomstig de regels van de kunst, dienen door de dienstverlener te worden herbegonnen. Zo niet geschiedt dit door het nemen van een ambtshalve maatregel door de [1 aanbesteder]1 op kosten en risico's van de dienstverlener, via een van de middelen van optreden vermeld in artikel 155. De dienstverlener stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-c42aceffc9c7a63c965f8722 (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 154.De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde. In voorkomend geval vermelden de opdrachtdocumenten de berekeningsbasis van de boetes.
Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn. De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn. Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing.
De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, en met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit.
Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt.
Indien de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn en een eigen bedrag, wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
Indien de opdracht niet uit delen of fasen in de zin van het vijfde lid bestaat, doch de opdrachtdocumenten dat gedeeltelijke uitvoeringstermijnen bepalen zonder deze daarom als bindend aan te wijzen, moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden.
----------
(1)<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-b7728f4caaf9233b74c91698 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 155.§ 1. Wanneer wordt overgegaan tot ambtshalve maatregelen in de vorm van uitvoering in eigen beheer of van opdracht voor rekening, worden de extra kosten uitsluitend berekend op de diensten die de in gebreke gebleven dienstverlener gehouden was uit te voeren en die werkelijk werden besteld bij de nieuwe dienstverlener of uitgevoerd in eigen beheer. Er wordt evenwel geen rekening gehouden met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, noch met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit, die de prijzen van de in gebreke gebleven dienstverlener of van de nieuwe dienstverlener hadden kunnen wijzigen. De prijzen die voor de berekening van de extra kosten in aanmerking komen, worden desgevallend verhoogd met de belasting over de toegevoegde waarde.
De boetes wegens laattijdige uitvoering blijven lopen ten laste van de in gebreke gestelde dienstverlener tot de werkelijke datum van uitvoering van de diensten en, in geval van opdracht voor rekening, uiterlijk tot het verstrijken van de termijn voor de uitvoering van ambtswege.
§ 2. De diensten die worden uitgevoerd voor rekening worden gekeurd en opgeleverd volgens de voorschriften van de oorspronkelijke opdracht.
Aan de dienstverlener die in gebreke is gesteld wordt behoorlijk kennis gegeven van de plaats waar en van de datum waarop de proeven zullen worden verricht. Hij mag er bij aanwezig zijn of er zich laten vertegenwoordigen, tenzij de nieuwe dienstverlener zich hiertegen verzet wanneer de keuringsverrichtingen in diens instellingen moeten plaatsvinden. In dit geval kan de in gebreke gestelde dienstverlener de mededeling van het resultaat van de het nazicht en de keuring eisen.
§ 3. De in gebreke gestelde dienstverlener draagt eveneens de kosten voor het plaatsen van de opdracht voor rekening. Ongeacht de voor de opdracht gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht bepaald, met een maximum van vijftien duizend euro.
----------
(1)<KB 2017-06-22/01, art. 47, 004; Inwerkingtreding : 30-06-2017>
Oplevering van de opdracht
```

### procurement-execution-rules-2013 p-79ed2856a266ed4661965719 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46.De vertragingsboetes zijn onafhankelijk van de in artikel 45 bedoelde straffen. Zij zijn eisbaar zonder ingebrekestelling door het eenvoudig verstrijken van de uitvoeringstermijn zonder opstelling van een proces-verbaal en worden van rechtswege toegepast voor het totaal aantal dagen vertraging.
Onverminderd de toepassing van de vertragingsboetes, vrijwaart de opdrachtnemer de [1 aanbesteder]1 in voorkomend geval tegen elke schadevergoeding die deze aan derden verschuldigd is op grond van zijn vertraging in de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2ac228f5e0746d564f9bc57d (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46/1. [1 De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 47.§ 1. Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, inactief is gebleven of middelen heeft aangevoerd die door de [2 aanbesteder]2 als niet gerechtvaardigd worden beoordeeld, kan deze laatste de ambtshalve maatregelen vermeld in paragraaf 2 treffen.
De [2 aanbesteder]2 mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44, § 2, af te wachten wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven.
§ 2. De ambtshalve maatregelen zijn :
1° het eenzijdig verbreken van de opdracht, in welk geval de [4 aanbesteder, behoudens in het in artikel 49, eerste lid, 1°, bedoelde geval, van rechtswege]4 het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag. Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;
2° de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;
3° het sluiten van één of meerdere opdrachten voor rekening met één of meerdere derden voor het geheel of een deel van de nog uit te voeren opdracht.
De maatregelen onder het eerste lid, 2° en 3°, worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer. Nochtans vallen de vertragingsboetes en straffen die bij de uitvoering van een opdracht voor rekening worden toegepast, ten laste van de nieuwe opdrachtnemer.
§ 3. De beslissing van de [2 aanbesteder]2 om tot de gekozen ambtshalve maatregel over te gaan, wordt bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt.
Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel.
Wanneer tot het sluiten van een overeenkomst voor rekening wordt overgegaan, wordt een exemplaar van de opdrachtdocumenten aangaande de te sluiten opdracht, bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer verzonden.
§ 4. Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten. In het tegenovergestelde geval komt het verschil ten goede aan de [2 aanbesteder]2.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>
Overige sancties
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 49.[1 Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, geen middelen heeft aangevoerd of middelen heeft aangevoerd die door de aanbesteder als niet gerechtvaardigd worden beoordeeld, treft deze laatste één of meer van de volgende maatregelen, indien hij op eender welk ogenblik vaststelt dat de opdrachtnemer de bepa lingen van artikel 5, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd:
1° de toepassing van een ambtshalve maatregel. In geval van eenzijdige verbreking van de opdracht door de aanbesteder, brengt dit niet met zich mee dat deze laatste het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag;
2° indien het een aannemer van werken betreft, een voorstel tot sanctie bij toepassing van artikel 19 van de wet van 21 maart 1991 houdende regeling van de erkenning van aannemers van werken;
3° de in artikel 48 bedoelde beslissing tot uitsluiting.
Wanneer de aanbesteder op grond van het onderhavige artikel een maatregel neemt, deelt deze dit onverwijld mee aan de auditeur-generaal van de Belgische Mededingings autoriteit. De melding bevat een omschrijving van de betreffende opdracht, een kopij van de voornaamste stukken en een verwijzing naar het onderhavige artikel.]1
----------
(1)<KB 2017-06-22/01, art. 27, 004; Inwerkingtreding : 30-06-2017>
Teruggave vertragingsboetes en straffen
```

### procurement-execution-rules-2013 p-74f4dacf3cbe99cea51b5afe (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 50.§ 1. De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :
1° geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de [2 aanbesteder]2, hetzij [3 aan de bij artikel 38/9, § 1, bedoelde omstandigheden]3 voor zover deze zich hebben voorgedaan vóór het verstrijken van de contractuele termijnen, in welke gevallen vanaf de datum waarop de betrokken betaling diende te geschieden, op de teruggegeven boetes van rechtswege een intrest dient uitbetaald te worden tegen de rentevoet bepaald in artikel 69;
2° gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties. Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht, voor zover de uitgevoerde [1 prestaties]1 evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te beëindigen.
§ 2. [3 De in artikel 38/15 bedoelde indieningsvoorwaarden zijn van toepassing]3 op de feiten en omstandigheden die ingeroepen worden bij de aanvragen tot teruggave van de bij § 1, 1°, bedoelde vertragingsboetes.
§ 3. Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf :
1° de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;
2° de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft.
----------
(1)<KB 2014-02-07/10, art. 70, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2c637bd9a99e2b743ead9cc5 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 51. De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering.
Deze teruggave is afhankelijk van de voorwaarde dat de opdrachtnemer alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen.
Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50, § 3.
Afdeling 8.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-ce581678b0f3378542596c53 (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
§ 6. Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd, en dit alles wat ook de nationaliteit en de verblijfplaats van het tewerkgesteld personeel zij.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-923296e35a741f9d43760a8d (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 78/1. [1 Bij de opdrachten voor werken geplaatst door een aanbestedende overheid, moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken. Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen.
De onderhavige bepaling doet geen afbreuk aan in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>
Organisatie van de bouwplaats
```

### procurement-execution-rules-2013 p-dd7b29189fe7b1fd1a325b20 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 79.Onverminderd de wetgeving betreffende het welzijn van de werknemers bij de uitvoering van hun werk, staat de aannemer in voor de orde op de bouwplaats tijdens de duur van de werken, en is hij verplicht, in het belang van de ambtenaren van de [1 aanbesteder]1 en van derden, zowel als in dat van zijn eigen personeel, alle nodige maatregelen te treffen om hun veiligheid te waarborgen.
De aannemer treft op zijn volle verantwoordelijkheid en op zijn kosten al de maatregelen die onontbeerlijk zijn voor de bescherming, de instandhouding en de integriteit van de bestaande constructies en werken. Hij neemt tevens alle voorzorgen die door de bouwkunst en door de bijzondere omstandigheden worden vereist om de naburige eigendommen te vrijwaren en om te vermijden dat daarin door zijn schuld stoornissen worden veroorzaakt.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### procurement-execution-rules-2013 p-f9ccf6a71aa8d888c875406b (context by lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 77.Het terrein dat door de werken of het bouwwerk wordt ingenomen, wordt door de [1 aanbesteder]1 gratis ter beschikking gesteld van de aannemer. Buiten dat terrein zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden, die hij voor de uitvoering van de opdracht nodig acht. Wil de [1 aanbesteder]1 de aannemer deze gronden geheel of ten dele verschaffen, dan wordt dit aangeduid in de opdrachtdocumenten.
Wanneer lokalen ter beschikking van de aannemer gesteld worden voor om het even welk gebruik, moet hij die lokalen in goede staat houden zolang hij ze in gebruik heeft, en moet hij ze desgevraagd op het einde van de opdracht in hun oorspronkelijke staat herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-c1b6929cb1ba59b36bcc07eb (cited by lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 78.§ 1. Ongeacht of zij voortvloeien uit de wet dan wel uit paritaire overeenkomsten op nationaal, gewestelijk of lokaal niveau, zijn alle wettelijke, reglementaire of conventionele bepalingen inzake de algemene arbeidsvoorwaarden, veiligheid en hygiëne, toepasselijk op al het personeel van de bouwplaats.
De aannemer neemt de nodige maatregelen zodat alle belanghebbenden de teksten van de collectieve overeenkomsten die op de bouwplaats van toepassing zijn, kunnen raadplegen.
§ 2. De aannemer, eenieder die in enig stadium als onderaannemer optreedt en eenieder die personeel ter beschikking stelt, is verplicht zijn personeel de lonen, bijlonen en vergoedingen te betalen tegen de prijs die is vastgesteld ofwel bij wet, ofwel door collectieve overeenkomsten gesloten door paritaire comités of door ondernemingsovereenkomsten.
§ 3. De aannemer houdt te allen tijde een dagelijks bijgewerkte lijst van al het personeel dat hij op de bouwplaats tewerkstelt, ter beschikking van de [1 aanbesteder]1 op een door deze op de bouwplaats aangeduide plaats.
Deze lijst bevat minstens de volgende individuele inlichtingen :
1° de naam;
2° de voornaam;
3° de geboortedatum;
4° het beroep;
5° de kwalificatie;
6° de reële prestaties per dag, op de bouwplaats geleverd;
7° [2 ...]2
[2 De onderhavige paragraaf is niet van toepassing op de opdrachten van werken waarvoor het in artikel 31ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoelde aanwezigheidsregistratiesysteem of -wijze op de werf verplicht is.]2
[2 § 3/1. De opdrachtnemer maakt, op eerste verzoek van de aanbesteder, de gegevens omtrent de uurlonen over, wanneer deze niet rechtstreeks kunnen geraadpleegd worden door de aanbesteder.]2
§ 4. De aannemer zorgt ervoor dat eenieder die in enig stadium als onderaannemer optreedt of personeel ter beschikking stelt op de bouwplaats, een dagelijks bijgewerkte lijst van al zijn op de bouwplaats tewerkgesteld personeel ter beschikking houdt van de [1 aanbesteder]1 op een door haar op de bouwplaats aangeduide plaats.
De verantwoordelijkheid voor het opstellen van deze lijst berust bij de onderaannemer of bij de persoon die personeel ter beschikking stelt. De lijst bevat de inlichtingen die in paragraaf 3 bedoeld worden.
§ 5. Alvorens zijn werk aan te vatten, maakt de aannemer, wat hem betreft, het volledig adres in België bekend waar de afgevaardigden van de [1 aanbesteder]1 zich op eenvoudig verzoek hiernagenoemde documenten ter beschikking kunnen doen stellen :
1° de individuele periodieke loonstaten, volgens het door de sociale wetgeving voorgeschreven model, van ieder op de bouwplaats werkend arbeider;
2° de periodieke aangifte aan de bevoegde dienst inzake sociale zekerheid.
Deze verplichting van de aannemer geldt ook wat de personen betreft die in enig stadium als onderaannemer optreden of personeel ter beschikking stellen, vooraleer zij hun werken aanvatten.
```

### procurement-execution-rules-2013 p-0f7eb757a5509d7280571874 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12.[1 § 1. De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden.
§ 2. In volgende gevallen doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):
1° wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers overeen komstig artikel 73, § 1, van het koninklijk besluit klassieke sectoren, artikel 72 van het koninklijk besluit speciale sectoren of artikel 79 van het koninklijk besluit defensie en veiligheid, al naargelang ;
2° wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer.
Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder.
Enkel in het in het eerste lid, onder 2°, bedoelde geval, staat de aanbesteder in voor de financiële en economische draagkracht en de technische en beroepsbekwaamheid van de betreffende onderaannemer(s).
§ 3. Wanneer de opdrachtnemer bepaalde onderaannemers in zijn offerte heeft voorgedragen overeenkomstig artikel 74 van het koninklijk besluit klassieke sectoren, artikel 73 van het koninklijk besluit speciale sectoren of artikel 140 van het koninklijk besluit defensie en veiligheid, al naargelang, kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer.
Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s) omdat deze zich in een uitsluitingsgrond bevind(en)t.
§ 4. Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek.]1
----------
(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-99a72111c44daa4a54ba7bd8 (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 41.Inzake keuringen worden onderscheiden :
1° de voorafgaande keuring als bedoeld in artikel 42;
2° de a posteriori uitgevoerde keuring als bedoeld in artikel 43;
3° voor de opdrachten voor diensten, de andere eventueel door de opdrachtdocumenten voorziene keuringswijzen.
[2 De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55, § 1, van de wet en de bepalingen van de opdrachtdocumenten.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>
Voorafgaande keuring
```

### procurement-execution-rules-2013 p-2ea08666f7360bded75ee32b (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 42.§ 1. De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd.
De keuring kan tijdens verschillende productiestadia worden verricht.
De producten die in een bepaald stadium niet aan de gestelde keuringsproeven voldoen, worden beschouwd zich niet in een staat te bevinden om voor keuring te worden aangeboden.
Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen of op zijn minst aan de regels van goed vakmanschap en aan de voorwaarden van de opdracht beantwoorden.
Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten. De opdrachtdocumenten bepalen hoeveel producten vernietigd zullen worden.
Wanneer de [1 aanbesteder]1 vaststelt dat het ter keuring aangeboden product niet in de voorwaarden verkeert om te worden onderzocht, wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd. De aanvraag wordt opnieuw gesteld van zodra het product klaar is voor keuring.
§ 2. Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd. Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij vóór het in gebruik nemen, hetzij bij het verwerken, hetzij na de uitvoering van de opdracht maar vóór de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan.
De eventuele vervanging van de gebrekkige producten doet voor de opdrachtnemer geen afbreuk aan de verplichtingen die voortvloeien uit de bepalingen van de artikelen 64, 65 en 92.
§ 3. Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan :
1° dertig dagen;
2° zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd.
Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
A posteriori uitgevoerde keuring
```

### procurement-execution-rules-2013 p-e1d37975438d494a64903b0d (context by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 43.§ 1. Ongeacht of er in een voorafgaande keuring is voorzien, kan voor de in de opdrachtdocumenten gespecifieerde categorieën van prestaties een keuring a posteriori worden verricht na de uitvoering van deze prestaties.
Deze keuringen en het nemen van stalen geschieden op tegenspraak overeenkomstig de voorschriften van de opdrachtdocumenten die de draagwijdte ervan nader bepalen.
§ 2. De [1 aanbesteder]1 deelt de resultaten van de keuring mee binnen de volgende termijnen na de uitvoering ervan :
1° dertig dagen;
2° zestig dagen indien de keuringsformaliteiten in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
§ 3. Voor de prestaties die aan een a posteriori uitgevoerde keuring onderworpen zijn, wordt :
1° hetzij in een specifieke aanvullende borgtocht voorzien;
2° hetzij op de betalingen van die prestaties een inhouding verricht totdat de resultaten van de keuring bekend zijn.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 7. - Actiemiddelen van de [1 aanbesteder]1
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
In gebreke blijven en sancties
```

### procurement-execution-rules-2013 p-225c89d741b8e0b6d291bb9c (context by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 40.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Soorten keuringen
```

### procurement-execution-rules-2013 p-fe3a368e6f1b061079d04b62 (context by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 16.[1 Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen. De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag.]1
----------
(1)<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>
Afzonderlijke opdrachten
```

### procurement-execution-rules-2013 p-86d335975f20a00cea1ccdf0 (cited by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 17.§ 1. Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten.
De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen. De [1 aanbesteder]1 kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten.
§ 2. Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertrouwelijkheid
```

### procurement-execution-rules-2013 p-4477ef7fd71466da1de0d397 (context by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 18.§ 1. De opdrachtnemer en de [1 aanbesteder]1 die bij de uitvoering van de opdracht kennis hebben van informatie of documenten of gegevens van gelijk welke aard ontvangen die als vertrouwelijk worden aangemerkt en met name betrekking hebben op het voorwerp van de opdracht, de vereiste middelen voor de uitvoering ervan en op de werking van de diensten van de [1 aanbesteder]1, nemen de nodige maatregelen om te voorkomen dat deze informatie, documenten of gegevens aan derden worden medegedeeld die er geen kennis mogen van nemen.
§ 2. De opdrachtnemer die bij de uitvoering van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de [1 aanbesteder]1 of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
De [1 aanbesteder]1 die in het kader van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de opdrachtnemer of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
§ 3. De opdrachtnemer neemt in zijn contracten met de onderaannemers de verplichtingen inzake vertrouwelijkheid over die hij dient na te komen voor de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 2. - Intellectuele rechten
Gebruik van de resultaten
```

### procurement-execution-rules-2013 p-a1d3aed68ceddd1511203c79 (context by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 146.Indien de opdrachtdocumenten voor het geheel of voor een deel van de te verlenen diensten één of meer gedeeltelijke bestellingen voorschrijven, is de uitvoering van de opdracht afhankelijk van de betekening van elke bestelling.
[1 De uitvoering van de opdracht is eveneens afhankelijk van de betekening van de bestelling indien de [2 aanbesteder]2 zich in de opdrachtdocumenten het recht heeft voorbehouden om de bestellingen aan te passen aan zijn noden ingevolge de vermelding in de inventaris van een post volgens prijslijst.]1
----------
(1)<KB 2014-02-07/10, art. 78, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-74cb9c0b52ca19c382f9243c (cited by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 147. § 1. De uitvoeringstermijn wordt bepaald hetzij in werkdagen hetzij in dagen, -weken of -maanden of nog van datum tot datum.
Wanneer de uitvoeringstermijn in werkdagen is gesteld, worden als zodanig niet beschouwd :
1° de zaterdagen, zondagen en wettelijke feestdagen;
2° de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald in een koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst.
Wanneer de uitvoeringstermijn in dagen, -weken, of -maanden is vastgesteld, worden de sluitingsdagen voor de jaarlijkse vakanties in de onderneming van de dienstverlener niet meegeteld, tenzij de uitvoeringstermijn een gunningscriterium van de opdracht vormde.
§ 2. De uitvoeringstermijn vangt aan, al naargelang, ofwel op de dag volgend op de datum waarop de opdracht is gesloten, ofwel op de dag van de bestelling.
De uitvoeringstermijn omvat de tijd die nodig is voor de voorbereiding van de diensten, inzonderheid de eventuele voorafgaande technische keuringen.
Diensten met vaste hoeveelheden of minimaal te verlenen diensten
```

### procurement-execution-rules-2013 p-cde0f181825a017783f22ac3 (context by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 148.Indien de opdrachtdocumenten vaste of minimaal te verlenen diensten vaststellen, verkrijgt de dienstverlener door het louter sluiten van de overeenkomst, het recht die vaste of minimale hoeveelheden uit te voeren.
[1 ...]1
----------
(1)<KB 2014-02-07/10, art. 79, 002; Inwerkingtreding : 03-03-2014>
Modaliteiten inzake prestaties
```

