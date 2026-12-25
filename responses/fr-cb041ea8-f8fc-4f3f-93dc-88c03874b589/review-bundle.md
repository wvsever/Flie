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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-371f255e-45f2-42fe-afd7-792b08a1b634

- inputSha256: `8df63dcc291e4e96efb8063a4a5b10c10e719ff7a86840e379a9d1a25ee2d223`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-f48006e290af3d316467fcbf (context), dimona-royal-decree-2002-recopy-2026-12/p-c4683509efbd2f7a14b3bff5 (cited), dimona-royal-decree-2002-recopy-2026-12/p-4d4631a2ca2e563c7240151e (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-371f255e-45f2-42fe-afd7-792b08a1b634","kind":"deadline","title":"Institution confirms registered Dimona data within ten working days; uncontested within five working days they become final proof","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"Dit besluit treedt in werking op 1 januari 2003"}],"actor":{"text":"The collecting institution (RSZ/ONSS) and the employer.","evidenceIds":["e1","e2"]},"action":{"text":"The institution issues a notice with the Dimona number and the registered data; the employer may contest it; uncontested data become final, save material error, and serve as proof of the declaration.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Notice at the latest ten working days after receipt; contest within five working days after the notice is sent.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10 working days; 5 working days.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","For Flie: only the institution's notice is proof of a declaration; an adapter must treat a Dimona as confirmed only on positive confirmation and surface the contest window. Current delivery channel of the notices not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4"],"note":"Royal decree of 5 November 2002 (Dimona), art. 13: the decree enters into force on 1 January 2003. Art. 11, on which this record rests, shows no amendment marker in the archived consolidation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6

- inputSha256: `29f86a83166a9c46de86b3071381f8d433faf61975b6443f11379a938bcdca04`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6","kind":"definition","title":"Students: extra Dimona data, including the workplace address replacing sending the contract to inspection (2002 report)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>"}],"actor":{"text":"Employers declaring a student.","evidenceIds":["e1"]},"action":{"text":"Must give the art. 7 data only for students; the workplace address in the declaration replaces sending a copy of the student contract to the inspection services.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Operative art. 7 as archived (consolidated to 31 March 2022): for persons referred to in art. 120 of the Employment Contracts Act, the employer adds the student capacity, the address of the place of performance only if it differs from the registered-office address recorded in the Crossroads Bank for Enterprises, the end date of the contract, and the planned hours per calendar quarter.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Changes to student declarations after the archived consolidation of 31 March 2022, for example on the hours quota, were not verified here.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Art. 7 is the operative text for the data to be declared. The statement that the workplace address replaces sending a copy of the contract to the inspection services comes only from the 2002 report.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-01","evidenceIds":["e6"],"note":"Royal decree of 5 November 2002 (Dimona), art. 7: the latest amendment marker (Act of 1 December 2016, art. 2, 1°) is in force from 1 December 2016. Other parts of the article are older. The passage quoted from the report to the King only explains the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `f0f07e9c7d8527af79fd2b4f2c7563cc498050dc53290fe58fd7288ca63c31c2`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (cited), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona royal decree of 5 November 2002, scope (arts. 1 to 3, as archived): employers declare the employment of their employees and of the persons art. 2 treats as employees, except the persons listed in art. 3, § 1, 2°","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969"},{"id":"e15","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"5° [1 [4 ...]4;]1\n[1 6° [4 ...]4.]1"},{"id":"e16","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"1° [3 ...]3"},{"id":"e17","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e18","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;\nb) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;"},{"id":"e19","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969"},{"id":"e20","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;"},{"id":"e21","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de personen bedoeld in artikel 1ter van de wet van 3 juli 1967"},{"id":"e22","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving."},{"id":"e23","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"The employer, including those who employ the persons art. 2 treats as employees and those treated as employers under social security legislation (art. 2, 2°). Employees are the persons whose employment is declared; the decree covers them but does not give them the duty to declare.","evidenceIds":["e7","e13","e22"]},"action":{"text":"Communicates the data of the declaration to the institution that collects the social security contributions. In principle this covers all employers and all employees, in the private and the public sector.","evidenceIds":["e13","e1","e7"]},"conditions":[{"text":"Treated as employees (art. 2, 1°): persons who work under the authority of another person without an employment contract; persons who do not work under such authority but are wholly or partly subject to the social security of employees; apprentices as defined under art. 1, § 1, third paragraph, of the Act of 27 June 1969; the persons of art. 1/1 of the Industrial Accidents Act of 10 April 1971; and the persons of art. 1ter of the Act of 3 July 1967.","evidenceIds":["e18","e19","e20","e21"]},{"text":"For the persons referred to in art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, the employer also communicates the data of art. 7/2.","evidenceIds":["e12"]}],"exceptions":[{"text":"Excluded are the persons referred to in arts. 16, 16bis, 17ter, § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969 (art. 3, § 1, 2°). Points 1° and 3° to 6° of art. 3, § 1 no longer contain an exclusion in the archived text.","evidenceIds":["e8","e14","e16","e10","e17","e15"]}],"timing":[{"text":"A temporary exclusion of occasional workers in horticulture and in hotels and catering has ended. Art. 13 says that it ceased to have effect on 1 January 2005; the notes in art. 3 date the removal of points 3° and 4° from 1 July 2006. The exact end date is not settled here.","evidenceIds":["e5","e11","e10","e17"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","The statement that the declaration covers all employers and employees in both sectors, and the description of the temporary exclusion, come from the 2002 Report to the King: explanatory text, not operative law.","History only: the 2002 Report to the King lists more exclusions (among them miners, merchant seamen, occasional work, volunteers and trainees within their traineeship). That list no longer matches art. 3, § 1 and must not be used for current exclusions.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","The royal decree of 28 November 1969, art. 1/1 of the Act of 10 April 1971 and art. 1ter of the Act of 3 July 1967 were not read for this record, so who the persons named there are is not described here.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e23"],"note":"Royal decree of 5 November 2002 (Dimona), art. 7/2: inserted by the royal decree of 23 December 2021, art. 4, in force from 1 January 2022. The other articles of the decree used in this record have earlier markers."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c488298d-5570-48e2-bc30-45b080afd54f

- inputSha256: `d3ea54ef4eeb9732145ae1470583b35d19a1104940579af5c77857318e468d8b`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-46ec6ae27090d7d094a5af1c (cited), dimona-royal-decree-2002-recopy-2026-12/p-ac61e8c9cd0d57003c5f7a6f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c488298d-5570-48e2-bc30-45b080afd54f","kind":"deadline","title":"Dimona working-time data may be corrected until end of the calendar day if the worker stops earlier","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"(2)<W 2016-12-01/13, art. 2,3°, 016; Inwerkingtreding : 16-12-2016>"}],"actor":{"text":"Employer that declared working-time data (arts. 5bis, 6, 6°, 7/1) in the Dimona.","evidenceIds":["e1"]},"action":{"text":"May modify those working-time data until the end of the calendar day concerned when the worker ends work earlier than planned; the King sets the deadline for extensions; art. 7, 4° data may be modified until the end of the term in art. 21 of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Until the end of the calendar day to which the data relate.","evidenceIds":["e1"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Applies only to the hour-based declarations (occasional workers, agency occasional workers, art. 7/1); not a general Dimona correction rule.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-16","evidenceIds":["e4"],"note":"Royal decree of 5 November 2002 (Dimona), art. 9ter: the latest amendment marker (Act of 1 December 2016, art. 2, 3°) is in force from 16 December 2016. The article itself is older; an earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-deca7c41-a81c-4364-8a62-6d92a942a210

- inputSha256: `1af041fe223a14cb20d71a5d367f273d93d5639fe869399d38c32824421fbfd7`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (cited), dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-35a907dd92427f0c86b72a36 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e02fbe7f9759104c6ca3c2a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-deca7c41-a81c-4364-8a62-6d92a942a210","kind":"deadline","title":"Dimona exit declaration due by the first working day after employment ends, unless the exit date was already declared; electronic filing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-bc2be6fcbda8be688d4cb848","quote":"Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De Dimona-aangifte moet verricht worden langs elektronische weg."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-bc2be6fcbda8be688d4cb848","quote":"(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer whose declared employment ends.","evidenceIds":["e1"]},"action":{"text":"Must communicate the Dimona number of the entry declaration (or identification data) and the exit date to the institution; the declaration is made electronically.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"No exit declaration where the exit date does not differ from the date already declared with the entry.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest on the first working day after the end of the declared employment.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 9 (passage p-d3c39f5d951b9639cf9a23fe, neighbouring) read with the report passage. Whether 'working day' excludes Saturdays for this purpose is not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Royal decree of 5 November 2002 (Dimona), art. 9: the latest amendment marker (royal decree of 23 December 2021, art. 6) is in force from 1 January 2022 and concerns the exception in the article. The main deadline is older; an earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7

- inputSha256: `bfef1e071824196ba278f4de8759040375737270f86c78abb2a746a5a946699b`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-5c62ed7c9ac296db32c19b01 (context), economic-law-code-2013/p-f5c134bc65df7d67ced5e3f2 (cited), economic-law-code-2013/p-1c5da374ee980171a78bd886 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7","kind":"exception","title":"Applying for or opening judicial reorganisation does not end ongoing contracts; the debtor may suspend performance during the stay but not of employment contracts, and flat-rate damages clauses have no effect during the stay (Code of Economic Law art. XX.56)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"Niettegenstaande enige andersluidende contractuele bepaling maakt de aanvraag of opening van de procedure van gerechtelijke reorganisatie"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"geen einde aan de lopende overeenkomsten noch aan de modaliteiten van hun uitvoering."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"binnen een termijn van vijftien dagen na hiervoor in gebreke te zijn gesteld door de schuldeiser in de opschorting"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"Vanaf de opening van de procedure kan de schuldenaar evenwel eenzijdig beslissen de uitvoering van zijn contractuele verplichtingen op te schorten voor de duur van de opschorting met een mededeling aan de medecontractant overeenkomstig artikel XX.49"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"Het recht van de schuldenaar om de uitvoering van zijn contractuele verplichtingen eenzijdig op te schorten, is niet van toepassing op de arbeidsovereenkomsten."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"Ingeval de schuldenaar dat recht uitoefent, kan de medecontractant de uitvoering van zijn eigen contractuele verplichtingen opschorten."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"blijven zonder gevolg tijdens de periode van opschorting en tot de integrale uitvoering van het reorganisatieplan ten aanzien van de in het plan opgenomen schuldeisers"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"W 2023-06-07/07, art. 77, 122; Inwerkingtreding : 01-09-2023"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"De schuldeiser kan evenwel de werkelijke door de niet-naleving van de hoofdverbintenis geleden schade opnemen in zijn schuldvordering in de opschorting."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-f5c134bc65df7d67ced5e3f2","quote":"De schuldvordering voor de schade die eventueel verschuldigd zou zijn aan de medecontractant wegens die opschorting, is onderworpen aan de opschorting."}],"actor":{"text":"Debtor undertaking in judicial reorganisation or transfer under judicial authority, and its contracting parties (for example clients, subcontractors and suppliers of a construction firm).","evidenceIds":["e1"]},"action":{"text":"Ongoing contracts and their terms of performance continue despite any contrary clause; the debtor may unilaterally suspend its contractual performance for the duration of the stay, by a notice to the other party under art. XX.49 § 1, where the reorganisation or transfer necessarily requires it, but not for employment contracts.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"A pre-stay breach by the debtor is no ground for termination if the debtor cures it within 15 days of a formal notice given after the stay was granted.","evidenceIds":["e3"]},{"text":"If the debtor suspends performance, the other party may suspend its own performance but may not terminate on that ground alone.","evidenceIds":["e6"]},{"text":"A claim of the other party for damages owed because of the debtor's suspension is itself subject to the stay (art. XX.56 § 2, second paragraph).","evidenceIds":["e10"]}],"timing":[{"text":"Flat-rate damages clauses, including interest-increase clauses, have no effect during the stay and until full performance of the reorganisation plan as regards the creditors included in the plan; the creditor may instead include its actual damage in its claim in the stay.","evidenceIds":["e7","e9"]},{"text":"Current wording of the transfer references since the law of 7 June 2023, in force 1 September 2023.","evidenceIds":["e8"]}],"limitations":["Research package rq-da1e2aa0baea13891800fce4bfc0d2ef.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XX was substantially amended in 2023; transitional rules and the notification procedure of art. XX.49 were not read in full. Flie does not model insolvency proceedings; the relevance is that employment contracts, and therefore attendance and payroll records, continue during a reorganisation. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): added the § 2, second paragraph rule that the other party's damages claim for the suspension falls within the stay."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e8"],"note":"Start of the quoted wording in the Code of Economic Law: Act of 7 June 2023, in force 1 September 2023. The transitional rules of that Act for procedures opened earlier are not archived. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e28fad42-2512-4d0b-b508-050150199e3f

- inputSha256: `b04030cb3823548cc61c95d002be3a0a28734fa4a704531668f768a6052e9a43`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (context), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e28fad42-2512-4d0b-b508-050150199e3f","kind":"obligation","title":"Wage assignments made under consumer or mortgage credit agreements follow arts. 27-35 of the Wage Protection Act (without art. 34 for mortgage credit); wages of minors cannot be assigned or seized for credit agreements (Code of Economic Law arts. VII.89 and VII.147/2)","actor":{"text":"Lenders enforcing an assignment of wages or income agreed in a credit agreement governed by Book VII, and employers as the assigned debtor (gecedeerde schuldenaar) to whom the lender sends its notices under art. 28 of the Wage Protection Act.","evidenceIds":["e1","e5","e6","e12"]},"action":{"text":"Treat any assignment of the amounts referred to in Judicial Code arts. 1409, 1409bis and 1410 § 1 (mortgage credit) or art. 1410 § 1 (consumer credit) as subject to arts. 27 to 35 of the Act of 12 April 1965 on the protection of workers' pay (for mortgage credit with the exception of art. 34), and execute it only up to the amounts due under the credit agreement on the day the assignment is notified.","evidenceIds":["e1","e2","e4","e5","e6"]},"exceptions":[{"text":"The income or wages of minors, emancipated or not, cannot be assigned or seized on the basis of credit agreements.","evidenceIds":["e3","e7"]}],"quantities":[{"text":"The limits referred to are those of Judicial Code art. 1409 (and art. 1411): employment income is counted after deduction of tax and social security withholdings; the slice above the top monthly ceiling (base amount EUR 1,706) can be assigned or seized without limit, the lowest slice (up to the base amount EUR 1,316) not at all, and the slices in between only in part. The amount that can be assigned or seized is reduced, within its limits, by a base amount of EUR 81 per dependent child. The base amounts are indexed by royal decree: the new amounts take effect on 1 January of the following year or, when the index has moved by more than 5% in the course of the year since the last adjustment, on the first day of the month after their publication in the Belgian Official Gazette (art. 1409, §§ 2 and 2bis).","evidenceIds":["e8","e9","e10","e11","e13","e14","e15"]}],"limitations":["Research package rq-38ca6b1a8c7d27fb121db7b0ff5964a2 (art. VII.147/2 in passage p-fcc6e0a24c80aca99337e212, indexed as \"Art. VII.147\"; mortgage credit chapter). The parallel consumer-credit rule, art. VII.89 (p-70470f4fbc7fa899e3ac5861), sits in another, unassigned package and is cited as context; it refers only to art. 1410 § 1 and does not exclude art. 34 of the Wage Protection Act.","8 December 2026 follow-up: Judicial Code arts. 1409-1412 are now archived (judicial-code-part-5-seizure-1967, Justel text) and the limits are summarised above and in a separate proposition on the attachable part of wages. The amounts in the text are base amounts (index of November 2022); the amounts for 2026 come from the royal decree of 3 December 2025, which is archived (attachable-wage-amounts-royal-decree-2025-12-03) but was not read or cited for this proposition, so the 2026 amounts are not stated here. Of arts. 27 to 35 of the Wage Protection Act (archived as wage-protection-act-1965), which govern the assignment procedure and forms, only art. 28 was read (9 December 2026), to confirm that the employer is the assigned debtor who receives the lender's notices; the other articles were not read for this proposition.","For Flie: payroll export or worker records might need to flag that a worker is a minor, because a credit-based wage assignment notified for a minor cannot be applied. Flie does not compute payroll deductions; the company's payroll provider applies any assignment.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"in de artikelen 1409, 1409bis en 1410"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.]","id":"e13"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.","id":"e14"},{"sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.","id":"e15"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-06","evidenceIds":["e16"],"note":"Start of the latest part of the record: the base amounts of art. 1409 of the Judicial Code, footnote (2), Act of 19 December 2023, in force 6 January 2024. The credit rules (arts. VII.89 and VII.147/2 of the Code of Economic Law) are older. An amendment of art. 1409 in force 26 February 2026 changed the indexation rounding, which the record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The amounts are base amounts; the indexed amounts change every year."},"verifiedOn":"2026-12-24"}}
```

## lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6

- inputSha256: `9d12646e7e3382a87a82b012edc95ca9d1694877cbc45749dcf540a257e2bac7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (context), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (cited), employment-contracts-act-1978/p-97304b50e9d72a9b5122165e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6","kind":"definition","title":"Profit-sharing distributions under the Act of 22 May 2001 are not wage for this Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"Voor de toepassing van deze wet, moeten niet als loon worden beschouwd"},{"sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001","id":"e2"},{"sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers","id":"e3"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-072283fca7ba285c0ad65af6","quote":"(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"Employers granting employee participation or profit premiums under the Act of 22 May 2001.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Such distributions in cash, shares or participation certificates are not wage for the application of this Act.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Payroll treatment for social security/tax is outside this text.","No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because what counts as wage under the Act is part of the employment and payroll scope of that entry, as for the other propositions on this Act."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e4"],"note":"Employment Contracts Act, art. 2bis: the present reference to the Act of 22 May 2001 carries marker 1 (Act of 14 December 2018, art. 11), in force 1 January 2018. The article itself was inserted on 29 December 2001 with an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e

- inputSha256: `7b4457b635dafcd6da3b3670bef834e69681155c0060b23bd668e9cbf2152750`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","kind":"obligation","title":"Economic unemployment of manual workers, default regime of art. 51 § 2 where no sector royal decree under § 1 exists (not PC 124): notice by posting or individual writing at least seven days ahead, same-day electronic notice to RVA/ONEM, limits of four weeks full or three months partial","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan "},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e17","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit� voor het bouwbedrijf ressorteren."},{"id":"e18","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e19","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e20","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e21","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>"}],"actor":{"text":"Employer suspending manual workers' contracts for economic lack of work where no royal decree under § 1 regulates its sector (the default regime of § 2).","evidenceIds":["e1","e15"]},"action":{"text":"May fully suspend for at most four weeks or introduce partial work; must notify by posting in the premises or individual writing at least seven days ahead stating the number and dates of unemployment days, start and end dates and the commitment not to outsource, and in a posting also either the workers concerned or the section(s) of the undertaking where work is suspended; must send the same-day electronic notice to RVA/ONEM with the economic reasons, inform the works council or union delegation the same day, and report the first day of actual suspension each month.","evidenceIds":["e1","e3","e4","e5","e7","e9","e11","e12","e25"]},"conditions":[{"text":"After four weeks of full suspension or three months of partial work (under three days a week or under one week in two), a full working week must be restored before a new suspension. Partial work of at least three days a week or one week in two may last longer than three months; partial work of less than one week in two needs at least two working days in the week worked, failing which its duration follows the four-week rule for full suspension (§ 3).","evidenceIds":["e1","e2","e6","e22","e23"]}],"exceptions":[{"text":"Non-compliance with notice formalities: seven days' normal pay from the first day of suspension; missing monthly notice: normal pay for suspended days (only before the notice if late).","evidenceIds":["e8","e10"]},{"text":"A later paragraph of § 7 adds, for an employer that does not follow 'the provisions of the first and third paragraphs', besides the seven days' normal pay, a normal wage of an amount set by the King for the suspended days of the following period; exceeding the maximum duration of the suspension or partial work costs normal pay for the period beyond the limits.","evidenceIds":["e13","e14"]},{"text":"Where a royal decree under § 1 regulates the sector, its notice form, notice terms and durations apply instead of § 2. For PC 124 (construction) the royal decree of 30 July 2010 does so: notice by posting when all manual workers of the company or of a site are suspended collectively, otherwise by a written notice handed to each worker; full suspension notified at the latest four working days ahead so that it can start on the fifth day; partial work notified at least seven days ahead, day of posting not included; no maximum duration for partial work of at least three days a week or one week in two. The same-day electronic notice to RVA/ONEM also applies under a § 1 regime (§ 1, third paragraph).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"The monthly notice of the first day of actual suspension is not required when a notice for the worker concerned was already made in the same calendar month under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph).","evidenceIds":["e26"]}],"timing":[{"text":"Notice at least seven days ahead, day of posting not included; RVA notice the same day; monthly first-day notice immediately.","evidenceIds":["e3","e4","e5","e7"]}],"quantities":[{"text":"4 weeks full; 3 months partial; 7 days notice.","evidenceIds":["e1","e3","e6"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The PC 124 royal decree of 30 July 2010 under § 1 (pc124-economic-unemployment-royal-decree-2010, in force 3 September 2010) is recorded in lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice terms), lk-a6280b58-3113-428d-9920-2a4757b43f3b (form of notice), lk-8635ea07-6f3a-409a-822e-9314a02154ac (four weeks full) and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771 (partial-work durations); this record only names that derogation. Decrees for other joint committees were not read. BC42 in the construction plan concerns this regime. Flie may prepare the posting text and planning view but must not file with RVA.","No executable rule; empty collections do not imply absence.","Which paragraphs 'the first and third paragraphs' in the later paragraph of § 7 (wage set by the King after the first seven days) refers to is not clear from the consolidated text, and the royal decree setting that wage was not read for this record.","LR5 improvement 2026-12-10: § 2 applies only \"bij ontstentenis van de bij § 1 getroffen regeling\" (e15), and the archived PC 124 royal decree of 30 July 2010 sets four working days for a full suspension; the title and actor therefore state the default regime, and an exception records the § 1 derogation with the PC 124 terms (e16-e21). Art. 51bis is linked with DEPENDS_ON (e24)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e24"],"note":"Art. 51bis: a suspension under art. 51 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e27"],"note":"Latest start among the parts the record uses: the change to art. 51 of the Employment Contracts Act by the Act of 15 January 2018 (art. 9), in force 15 February 2018. The other parts, including the PC 124 decree of 2010, are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-970173de-ea33-4718-b95c-5d23cc163107

- inputSha256: `de83a8524afa2536a375e471a7a0a54d4a6d4c2da05d236620472fbbc4980eb0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-718edcabec4814b69722f975 (context), employment-contracts-act-1978/p-db703b76cc69f2200175d284 (cited), employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (cited), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-rate-outplacement-act-2001-09-05/p-03e067aba38e9b3847fa601a (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (cited), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (context), employment-rate-outplacement-act-2001-09-05/p-b08c3b1dcc0fffa547e2832e (context), employment-rate-outplacement-act-2001-09-05/p-aaef2275c60296e22f49ac95 (cited), employment-rate-outplacement-act-2001-09-05/p-65a429e50035bee20b69e3bb (context), employment-rate-outplacement-act-2001-09-05/p-bcd2d6fe8347000098f5db8b (context), employment-rate-outplacement-act-2001-09-05/p-49c0fc2ba7aa4c3e9d107e20 (cited), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (cited), employment-rate-outplacement-act-2001-09-05/p-aa4475c9832f0fbd3fce6841 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-970173de-ea33-4718-b95c-5d23cc163107","kind":"financial","title":"Indemnity in lieu of notice equals current pay and benefits for the notice period, with variable pay averaged over the last twelve months or, if shorter, the part of them in service","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"in artikel 40 van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien."},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit"},{"id":"e13","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"De outplacementbegeleiding wordt gewaardeerd op 4 weken loon"},{"id":"e14","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding"},{"id":"e15","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"In dat geval mag de werkgever geen vier weken aanrekenen op de in"},{"id":"e16","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>"},{"id":"e17","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-aaef2275c60296e22f49ac95","quote":"Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact."},{"id":"e18","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-49c0fc2ba7aa4c3e9d107e20","quote":"herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn"},{"id":"e19","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-ea64daa6cc8e1070b359d99f","quote":"schriftelijk een geldig outplacementaanbod aan de werknemer"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-ea7c083b2db29a66dfed7fe5","quote":"De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e22","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-db703b76cc69f2200175d284","quote":"(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Party ending an open-ended contract without urgent reason or without observing the notice period set in arts. 37/2, 37/5, 37/6 and 37/11.","evidenceIds":["e1","e8"]},"action":{"text":"Must pay the other party an indemnity equal to current pay for the notice period (or its remainder), including contractual benefits; variable parts averaged over the previous twelve months or, where the worker was not in service for all of them, over the part of those twelve months in which the worker was in service.","evidenceIds":["e1","e2","e3","e23"]},"conditions":[{"text":"During adapted work (art. 31/1), or during a reduction of working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 that was not agreed for an indefinite period, current pay is the pay without the adaptation or reduction (art. 39, §§ 2 and 2/1).","evidenceIds":["e4","e7","e24"]},{"text":"When the employer gives notice in breach of art. 40 of the Labour Act of 16 March 1971 (pregnancy protection), the indemnity always equals current pay for the full notice period, never only the remainder; the art. 40 protection indemnity is due on top (art. 39, § 3).","evidenceIds":["e9","e10"]},{"text":"For flat-rate-paid workers, the weekly pay used to compute the indemnity is the monthly pay multiplied by three and divided by thirteen.","evidenceIds":["e11"]}],"exceptions":[{"text":"When the dismissal is given by an undertaking in difficulty or one facing exceptionally unfavourable economic circumstances (both as defined by royal decree), the employer may pay the indemnity in index-linked monthly instalments (art. 39bis).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Outplacement set-off (Act of 5 September 2001, arts. 11/1, 11/5, 11/7, 11/11; in force 1 January 2014, except art. 11/5, § 4: 15 February 2018): when the employer ends the contract with an indemnity based on a notice period of at least 30 weeks (or its remainder), the worker is entitled to a dismissal package of 60 hours of outplacement valued at 4 weeks' pay plus an indemnity on which four weeks are set off for that value. The employer must make a valid written outplacement offer within fifteen days after the contract ends; if he offers none after the art. 11/7 procedure, offers a non-compliant one or does not actually provide it, the worker regains the full indemnity (art. 11/11). No set-off when the worker proves within seven days, by medical certificates, that he is medically unfit for outplacement (art. 11/5, § 4). The section does not apply to workers under chapter V of title IV of the Generation Pact Act of 23 December 2005.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e22"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: payroll export data (variable pay history) may feed such calculations, but Flie does not compute indemnities.","No executable rule; empty collections do not imply absence.","The archived Dutch text of art. 39 § 1 reads 'zonder dringende reden of zonder inachtneming van de opzeggingstermijn' ('or'); the actor text follows it. The royal decree defining the undertakings of art. 39bis was not read for this record.","LR5 improvement 2026-12-11: added the outplacement set-off of the Act of 5 September 2001 (archived employment-rate-outplacement-act-2001-09-05, arts. 11/1, 11/5, 11/7, 11/11) as an exception, the art. 39, § 1 rules on notice in breach of art. 40 of the Labour Act and on flat-rate weekly pay as conditions. No existing proposition records the art. 11/5 package, so no DEPENDS_ON edge is added; the outplacement rules (60 hours, minimum and maximum value, phases) are summarised only as far as they change the indemnity. Sector agreements (e.g. construction) and the art. 39ter employability budget, financed by contributions on part of the indemnity, are not covered here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e22","e25"],"note":"Latest start among the parts the record uses: the change to art. 39 of the Employment Contracts Act by the Act of 7 October 2022 (art. 10), in force 10 November 2022. The outplacement part is from 15 February 2018. The marker for art. 39bis (Act of 22 January 1985) has no date, but it is older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c66770c6-cd4f-48cf-88e2-529996182bb1

- inputSha256: `4091ea4d986f8639fadce7bb9b798fbe3d5ad5686bd2cde1ca81dbe9d85e32b9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (context), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (cited), employment-contracts-act-1978/p-3a219d4181e6e7494907924a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c66770c6-cd4f-48cf-88e2-529996182bb1","kind":"obligation","title":"Foster parents: right to absence for placement duties; the Act's 5 days a year must be raised by royal decree from 2008 to at most 10 per calendar year and family (current number unknown)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"dienen deze dagen onder hen te worden verdeeld"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"tot maximum 10 per kalenderjaar en per gezin"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"de wijze en het tijdstip waarop de werkgever moet verwittigd worden"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-feb3ba863fa5dda3151d40d2","quote":"Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007>"}],"actor":{"text":"Employee appointed as foster parent by a court or recognised foster care service.","evidenceIds":["e3"]},"action":{"text":"May be absent from work to fulfil obligations and assignments, or deal with situations, arising from the placement; if both foster parents are employees appointed as foster parents, the days are shared between them.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The employer must be notified in the manner and at the time the King sets by royal decree, which also defines foster parent, foster family and the placements and situations covered; that decree is not archived, so these conditions are UNKNOWN.","evidenceIds":["e6"]}],"quantities":[{"text":"The Act's base figure is at most 5 days a year (art. 30quater, § 1). From 1 January 2008 the King must raise that number, after advice of the National Labour Council, to at most 10 per calendar year and per family (§ 2, second paragraph); the King may also raise it generally without prejudice to more favourable arrangements, and adapt it for some categories of workers. The number applicable today is set by the implementing royal decree, which is not archived: UNKNOWN. Do not treat 5 days as the current maximum.","evidenceIds":["e1","e2","e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The implementing royal decree is not read; the applicable number of days is unverified.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: title and quantity corrected; art. 30quater, § 2, second paragraph, uses 'verhoogt' (the King must raise the number from 1 January 2008, to at most 10 per calendar year and family), so 5 days is the Act's base figure and not the current maximum; the applicable number remains UNKNOWN until the implementing royal decree is archived and read.","LR5 improvement 2026-12-11: the Act leaves to the King the meaning of foster parent and foster family, the kinds of placement and situations covered, and how and when the employer must be notified; whether and by whom the days are paid is not stated in art. 30quater and is UNKNOWN. The long-term foster-parent leave of art. 30sexies (lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33) is a separate right that applies without prejudice to art. 30quater.","LR5 improvement 2026-12-11: non-triggering scenario: an employee who is not appointed as foster parent by a court, a recognised foster-care service, l'Aide à la Jeunesse or the Comité Bijzondere Jeugdbijstand has no right to absence under this article."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e2","e7"],"note":"Employment Contracts Act, art. 30quater: the article is in force since 8 May 2007, but the King's duty to raise the number of days runs from 1 January 2008, and that later date is used. The royal decree that sets the raised number is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1

- inputSha256: `be211c07c8393b1487cf7b1b435464c877e245797abc154681d5dce9471d4ca3`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), rva-infoblad-e29-construction-bad-weather/p-5ee73e4e6a6b4cb7f9a309bb (context), rva-infoblad-e29-construction-bad-weather/p-b4db2647c73d9e8a612fd5f7 (cited), rva-infoblad-e29-construction-bad-weather/p-47f8b176d38b7634e7e44e4f (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1","kind":"definition","title":"Bad weather suspends a manual worker's contract insofar as the work becomes impossible and on condition that the worker was warned not to present himself, once all compensatory rest days due have been granted (Employment Contracts Act art. 50, first and second paragraphs; art. 51bis)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"<W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"moet eveneens worden verdaagd zolang"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Onder slecht weer worden de weersomstandigheden verstaan waarvan u in uw mededeling aan de RVA aantoont dat ze, gezien de aard van het werk, de uitvoering onmogelijk maken."},{"id":"e11","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Er moet een rechtstreeks oorzakelijk verband bestaan tussen het slechte weer en de werken die worden uitgevoerd."},{"id":"e12","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Vorst of hevige regenval, waardoor metselwerken of ruwbouwwerken onmogelijk worden."},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Wanneer slecht weer een indirecte oorzaak is waardoor er niet kan worden gewerkt, kunt u eventueel een andere vorm van tijdelijke werkloosheid aanvragen, zoals overmacht."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-b4db2647c73d9e8a612fd5f7","quote":"Als door het slechte weer bepaalde grondstoffen niet tijdig kunnen worden geleverd, kunnen de arbeiders die daardoor zonder werk vallen, tijdelijk werkloos gesteld worden wegens overmacht."},{"sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.","id":"e15"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"}],"actor":{"text":"Employer of a manual worker whose work is prevented by bad weather.","evidenceIds":["e1","e7"]},"action":{"text":"Bad weather suspends the performance of the contract insofar as the work becomes impossible and on condition that the worker was warned that he need not present himself (art. 50, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 50 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e7","e8","e9","e15"]},{"text":"The King may, after advice of the management committee of the fund for workers dismissed on closure of undertakings and of the National Labour Council, define the bad weather that makes work impossible (art. 50, second paragraph, inserted by the Act of 26 June 1992, in force 10 July 1992).","evidenceIds":["e2","e3","e4"]},{"text":"Art. 51bis (cumulative): a suspension under art. 50 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e6"]},{"text":"RVA guidance (leaflet E29, INSTRUCTION, not law), written for temporary unemployment because of bad weather rather than for art. 50 itself: bad weather means the weather conditions that the employer shows in its communication to the RVA make performance impossible, given the nature of the work; a direct causal link must exist between the bad weather and the work being performed (example given: frost or heavy rain making masonry or shell construction impossible).","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"RVA guidance (leaflet E29, INSTRUCTION, not law): where bad weather is only an indirect cause of the work stopping (example given: raw materials not delivered in time because of the weather), the RVA points to another form of temporary unemployment, such as force majeure, instead of bad weather.","evidenceIds":["e13","e14"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The first paragraph carries no amendment footnote in the consolidation; its original entry into force was not read. Whether the King has used the second-paragraph power, and the royal decree on the proof of bad weather (art. 50, third paragraph), were not read for this record and stay unknown.","The monthly first-day communication (records lk-f17070ca-a6af-4c75-80d4-8355a94c6d34 and lk-e3751165-e778-47a2-9358-f6c71dd9d46f; content lk-56619d5f-c887-43d4-827d-4817ea504a58), the normal-wage sanction for a missing or late communication (lk-676e6a33-8214-49d1-9862-c32ffbc7903c; definition lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4) and the duty to warn the worker when work resumes (lk-52e54d13-5186-4829-b12f-bd72434efa10) are separate records. Record lk-3e3adc46-6620-4f99-834e-9c46680aa274 stated the same first and second paragraphs and was merged into this record on 16 December 2026.","For Flie: weather data may support, never decide, a suspension; the RVA filing is an official act outside Flie.","LR5 improvement 2026-12-16: split from the compound record lk-c158fddb-cc9f-4ff8-8615-b082d706c479, which joined several independently amendable rules of the same article. This successor states only the suspensive effect of bad weather and its conditions.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples in the condition and exception marked as guidance, never as law; the binding texts cited lead and prevail. The leaflet's examples are illustrations, not an exhaustive test; Flie must not infer bad weather or a suspension from weather data.","LR5 improvement 2026-12-16: lk-3e3adc46-6620-4f99-834e-9c46680aa274 duplicated this record (same art. 50 rule and quotation) and was merged into it; its E29 guidance (e10 to e14, passage p-b4db2647c73d9e8a612fd5f7) is carried over as a labelled guidance condition and exception. E29 speaks of temporary unemployment for bad weather, not of the art. 50 suspension as such.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-c158fddb-cc9f-4ff8-8615-b082d706c479","evidenceIds":["e1"],"note":"Atomic successor: art. 50, first and second paragraphs, with the art. 51bis prerequisite."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 50 is possible only after all full compensatory rest days due have been granted (target record)."},{"type":"MERGED_FROM","target":"lk-3e3adc46-6620-4f99-834e-9c46680aa274","evidenceIds":["e1","e10"],"note":"The merged record stated the same art. 50, first and second paragraphs (same quotation e1), without the art. 51bis prerequisite; its E29 guidance on the meaning of bad weather, the direct causal link and the indirect-cause/force-majeure example is carried over here as labelled guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e16"],"note":"Latest start among the articles of the Employment Contracts Act that the record uses: the change to art. 1 by the Act of 24 December 2020 (art. 44), in force 1 January 2021. Art. 50 is older. The RVA leaflet that the record also quotes gives no start date for its guidance. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a

- inputSha256: `eb446ba654a46fe3f281bd56009740581158748b5f61c023e5b8bb96e5b6e9ed`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (cited), employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a","kind":"obligation","title":"Birth leave: twenty days within four months, first three paid by the employer, with dismissal protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"stelt zijn werkgever hier vooraf van in kennis."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"eindigt vijf maanden te rekenen vanaf de dag van de bevalling"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind."},{"sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit","id":"e8"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"behalve om redenen die vreemd zijn aan de opname van het"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.\nVoor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-32c9c58e199dddc19d845599","quote":"(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employee whose parentage of the child is established (or, failing such a person, a qualifying co-parent).","evidenceIds":["e1"]},"action":{"text":"May take birth leave; the employer pays the first three days and the rest is paid by health insurance; during the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove and, at the worker's request, state in writing.","evidenceIds":["e1","e3","e5","e9","e10","e11"]},"conditions":[{"text":"Prior notice to the employer.","evidenceIds":["e4"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after the employer knows of the birth is presumed linked to it; lump sum of three months' gross pay unless the employer proves otherwise, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30, § 5).","evidenceIds":["e7","e13","e14"]},{"text":"The right to maternity leave under art. 39 of the Labour Act of 16 March 1971 excludes, for the same parent, the right to birth leave (art. 30, § 2).","evidenceIds":["e8"]},{"text":"Birth leave granted to a qualifying co-parent is deducted from that worker's right to adoption leave under art. 30ter (art. 30, § 2).","evidenceIds":["e16"]}],"timing":[{"text":"Within four months from birth; protection against dismissal from the notification to the employer, and at the latest from the first day of the leave, until five months after the birth. Ending the contract after that period counts as dismissal within it if any preparation, including the decision to dismiss, was made during it.","evidenceIds":["e1","e6","e9","e12"]}],"quantities":[{"text":"20 days for births from 1 January 2023 (15 before); 3 days paid by employer; protection lump sum six months' gross pay if there is no reason or the reason is not unrelated to the leave, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection.","evidenceIds":["e2","e3","e5","e15"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Later increases planned by other laws, if any, are not in the archive. For Flie: leave types and paid/unpaid split are payroll mapping inputs, not computed rules.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2","e17"],"note":"Employment Contracts Act, art. 30, § 2: twenty days for births from 1 January 2023. The rest of the present wording is from 10 November 2022 (Act of 7 October 2022, art. 6). A smaller number of days applied to earlier births."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee080b26-0863-4af3-a6da-350cefcdcb2e

- inputSha256: `c48c29555fd889c0bc5e20249fdde36a7daff223c20f33b681a58eeaac36308f`
- dependencyDigests: `{}`
- passages: fod-withholding-construction/p-5574daed2074f05c43013a45 (context), fod-withholding-construction/p-2ad4eac7dcf887bbf6461f93 (cited), fod-withholding-construction/p-11888a82e6a9b897b06b6ec7 (cited), fod-withholding-construction/p-e0c1b28c18a66f88b05c86ad (cited), fod-withholding-construction/p-b1800c19d5adeb126d66bbae (cited), fod-withholding-construction/p-6119e51a772330e0caabeabf (context), fod-withholding-construction/p-d7d838e7c02ce790e2544281 (context), fod-withholding-construction/p-0b50ed69d921c8af6751f898 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee080b26-0863-4af3-a6da-350cefcdcb2e","kind":"definition","title":"FOD Financiën: works covered by tax withholding in construction are art. 20 § 2 VAT royal decree no. 1 works plus ready-mix concrete delivery, with listed agriculture, horticulture and forestry activities excluded","actor":{"text":"Principals and contractors of works subject to tax withholding and joint liability (arts. 54 and 55 WMGI).","evidenceIds":["e1","e9"]},"action":{"text":"Covered works: all works in immovable property within art. 19 § 2 VAT Code (building, renovating, finishing, fitting out, repairing, maintaining, cleaning or demolishing immovable property by nature, and supplying a movable good and at once fixing it to immovable property so that it becomes immovable by nature), in so far as they are not already such works, the listed supply-and-install operations (heating, air conditioning, sanitary, electrical except lighting appliances and lamps, alarm, kitchen and bathroom fittings, exterior shutters, wall and floor coverings) and their attachment, repair, maintenance and cleaning, the provision of staff for such works, and the delivery of ready-mix concrete.","evidenceIds":["e1","e2","e3","e4","e5","e10","e12","e13","e14"]},"exceptions":[{"text":"Listed agriculture, horticulture and forestry activities (crop growing, nurseries, support activities, forestry, landscaping services, etc.) are excluded under art. 53 § 1, a WMGI according to the page.","evidenceIds":["e7","e8"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI; the page says the same).","evidenceIds":["e11","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 and 58 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55 and recovery-code-art-58, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","Cross-check 2026-12-08: art. 20 § 2 of VAT royal decree no. 1 is archived as vat-royal-decree-1-art-20 (current text from 01.01.2024, p-832fa2b5680f41fcc33433a2); it refers to art. 19 § 2 of the VAT Code, archived as vat-code-art-19 (p-d540ce2de54f8ddd36a33007), whose definition is the one the page quotes. The legal basis of the exclusion list is recovery-code-art-53, first paragraph, 1°, a (p-8e32324d6420a081a27645cc, p-d6e0acba46cb3ad2b05c47d9), which lists the 33 excluded activities ending with '33) landschapsverzorging' (art. 53 as amended by the Act of 20.12.2021, in force 07.01.2022); royal-decree-2019-12-20 contains no exclusion list. Whether landscaping ('Landschapsverzorging') work by a Flie user is excluded must still be checked case by case.","Ready-mix concrete: the page's own definition of covered works names only 'de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje' (fod-withholding-construction p-0b50ed69d921c8af6751f898, e10), as does the statute ('alsook de levering van stortklaar beton', recovery-code-art-53 p-8e32324d6420a081a27645cc). The words 'de vervaardiging van beton in speciaal daartoe uitgeruste centrales en/of de levering van beton aan de gebruikers' (p-e0c1b28c18a66f88b05c86ad) are the page's citation of the referenced provision of the royal decree of 4 March 1975 on the construction joint committee, not the tax definition; the manufacture of concrete is therefore not named as a covered work."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek"},{"id":"e2","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw"},{"id":"e3","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven."},{"id":"e4","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat"},{"id":"e5","sourceId":"fod-withholding-construction","passageId":"p-11888a82e6a9b897b06b6ec7","quote":"het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed"},{"id":"e7","sourceId":"fod-withholding-construction","passageId":"p-e0c1b28c18a66f88b05c86ad","quote":"In de praktijk zijn de volgende activiteiten uitgesloten van de inhoudingsplicht, overeenkomstig artikel 53, §1, a, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (WIGV):"},{"id":"e8","sourceId":"fod-withholding-construction","passageId":"p-b1800c19d5adeb126d66bbae","quote":"Landschapsverzorging/ diensten inzake landschapsaanleg"},{"id":"e9","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"de opdrachtgever natuurlijke persoon die werken laat uitvoeren voor louter privédoeleinden niet bedoeld wordt"},{"id":"e10","sourceId":"fod-withholding-construction","passageId":"p-0b50ed69d921c8af6751f898","quote":"evenals de levering van stortklaar beton bedoeld in art. 1, a, vierde lid, achtentwintigste gedachtestreepje"},{"id":"e11","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e12","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen"},{"id":"e13","sourceId":"fod-withholding-construction","passageId":"p-2ad4eac7dcf887bbf6461f93","quote":"Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:"},{"id":"e14","sourceId":"fod-withholding-construction","passageId":"p-11888a82e6a9b897b06b6ec7","quote":"de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt"},{"id":"e15","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Inwerkingtreding op 07.01.2022."},{"id":"e16","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"Art. 58 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e15","e16"],"note":"The page is guidance and has no start of its own; the date comes from the law it explains. Art. 53 of the Recovery Code, which defines the works and the excluded activities, has its archived wording since 7 January 2022 (Act of 20 December 2021); the archive does not show which words changed. Art. 53 itself and art. 58 apply since 1 January 2020, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2375598e-871e-4bff-9d72-627d3a613591

- inputSha256: `042dd5d465f6c0b49d801ea230e227bc9a0108fbfd6c76f2363ed2c971d80345`
- dependencyDigests: `{}`
- passages: fod-withholding-summary/p-7d275ac1bae4cd3b1dfdf15d (context), fod-withholding-summary/p-bb3016ab7e89cad74bd79a03 (cited), fod-withholding-summary/p-2fbf3cbd2e44a7e37db5de97 (cited), fod-withholding-summary/p-39168b501d50d68e112c51c8 (cited), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (context), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2375598e-871e-4bff-9d72-627d3a613591","kind":"obligation","title":"Tax withholding (FOD Financiën): principals and contractors in construction (incl. ready-mix concrete), security and meat sectors check tax debts of contractors and withhold and pay a percentage of the invoice","actor":{"text":"Principals, contractors and subcontractors who carry out or have carried out activities in construction (including delivery of ready-mix concrete), security/surveillance services or the meat sector.","evidenceIds":["e1","e2"]},"action":{"text":"Per the FOD Financiën page (guidance): check whether their contractors or subcontractors have tax and non-tax debts (via checkinhoudingsplicht.be) and, if so, withhold a percentage of the invoice amount and pay it to FOD Financiën. The statute (art. 55 WMGI) imposes the withholding where the co-contractor has debts at the moment of payment, limits it where applicable to the amount of those debts (§ 3), and makes the FOD Financiën public database evidential for arts. 54 and 55; it does not itself state a separate duty to check. The page notes that a separate social security withholding obligation also exists.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10","e15"]},"conditions":[{"text":"The contractor or subcontractor has tax or non-tax debts at the moment of payment (art. 55, § 1, WMGI; the page does not state the moment). Sums covered by a correctly observed payment plan, and debts under suspension during a judicial reorganisation, do not count as debts (art. 53, second paragraph, WMGI).","evidenceIds":["e4","e9","e16"]}],"exceptions":[{"text":"Per the FOD Financiën page (guidance): certain agriculture, horticulture and forestry activities are excluded from the construction scope. The page gives no legal basis here; the scope of the works is set by art. 53, first paragraph, 1°, WMGI (see limitations).","evidenceIds":["e1"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI).","evidenceIds":["e8"]}],"quantities":[{"text":"Law (art. 55, §§ 1 to 3, WMGI): 15 percent of the amount owed, excluding VAT, limited where applicable to the amount of the contractor's or subcontractor's debts at the moment of payment (§ 3), whatever the invoice amount. Where the invoice presented is equal to or above EUR 7,143, § 5 has the payer who finds through the FOD Financiën database that he must withhold invite the co-contractor to produce a certificate showing the amount of the debt; if the co-contractor confirms that the debts are higher than the withholding, or does not produce the certificate within one month of the request, the payer must withhold and pay the 15 percent (see lk-a720aeae-8271-4660-a27d-9f77632bcf5e). The page itself speaks only of 'een bepaald percentage van het factuurbedrag'.","evidenceIds":["e11","e12","e15","e13","e4","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","The page does not state the rate; the 15% rate is in recovery-code-art-55 § 1 and § 2 (p-0092b24d6492a5a0f04cfbbd, p-0efd8e5d3aecc5d521db4e14), with the limit to the debts in § 3 (p-ca666b97bb201a4a20e8cb9b). A separate social security withholding exists (RSZ, RSVZ); the footnote cites art. 55 WMGI and former art. 403 WIB 92.","Cross-check 2026-12-08: the social 35 percent withholding is in social-security-act-1969 art. 30bis § 4 (p-07a31f6a647d23be01194a45). The sectors on the page match recovery-code-art-53 (works under art. 20 § 2 of VAT royal decree no. 1 and ready-mix concrete, p-8e32324d6420a081a27645cc) and royal-decree-2007-12-27 arts. 1 and 2 (security and meat sectors, p-e66fe06fdaeab2b70c6c0a6d, p-01d0268de2b5560e05ca3ee9). Current force not certified.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3, p-cdd7d06a747d6d00ebdd8a10), the FOD Financiën and RSZ check-service page (not law, undated), gives the same three areas (works in immovable property, guarding and surveillance services, certain meat-sector activities) and says the tax withholding covers non-fiscal debts whose collection is entrusted by law to FOD Financiën.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) confirms that the RSVZ withholding comes on top of the existing tax and RSZ withholding, that an enterprise designated for both RSZ and tax debts is not also designated for RSVZ debts, and that total withholding across all regimes never exceeds 50% of the invoice excluding VAT; its table of combined percentages is an image not in the archived text, so it gives no tax percentage. securex-withholding-construction-cleaning-faq covers only the RSVZ part. Neither settles a point of the tax regime; the tax rate remains as in recovery-code-art-55.","LR5 improvement 2026-12-10: Art. 58 WMGI exclusion of a natural-person principal acting for purely private purposes added as an exception; the checking step labelled as the page's practical instruction and the condition tied to the moment of payment (art. 55, §§ 1 and 5, WMGI).","LR5 improvement 2026-12-10 (round 26): the 15% rate of art. 55, §§ 1 and 2, WMGI (e11, e12) and the EUR 7,143 certificate route of § 5 (e13) moved from the limitations into a quantity; the agriculture, horticulture and forestry exclusion labelled as the page's statement."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de bouwsector, met inbegrip van de levering van stortklaar beton1"},{"id":"e2","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de sector van de bewakings- en/of toezichtsdiensten2,"},{"id":"e3","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Die opdrachtgevers, aannemers en onderaannemers moeten nagaan of hun aannemers of onderaannemers fiscale en niet-fiscale schulden hebben."},{"id":"e4","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Als dat het geval is, moeten zij een bepaald percentage van het factuurbedrag inhouden en doorstorten aan de FOD Financiën4."},{"id":"e5","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Opgelet: ook voor de Sociale Zekerheid bestaat er een inhoudingsplicht."},{"id":"e6","sourceId":"fod-withholding-summary","passageId":"p-39168b501d50d68e112c51c8","quote":"Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link)."},{"id":"e7","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud."},{"id":"e8","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft"},{"id":"e10","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55"},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-0efd8e5d3aecc5d521db4e14","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e14","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e15","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e16","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e17","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e17"],"note":"Start of the latest wording relied on: art. 53 of the recovery code, changed by the Act of 20 December 2021, in force 7 January 2022. The withholding duty (arts. 53 to 55 and 58) is older and applied in an earlier wording from 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-042bdc67-3661-43d1-91a6-9181240af3f3

- inputSha256: `61cab4a409d2a22924c94f222d4e67fa5df227564311ddfae516debcc3e5920a`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (cited), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-042bdc67-3661-43d1-91a6-9181240af3f3","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): interns and dual-learning pupils are assimilated to workers and must follow the training; a school VCA certificate or a curriculum meeting the objectives can exempt them; observation-only interns need no training but must be informed","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Zij moeten dus de basisveiligheidsopleiding volgen."},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest."},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist."},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats"},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"en uiterlijk binnen een maand na het begin van die tewerkstelling."},{"id":"e9","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f4083470bc92a996ea21bec1","quote":"steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors who take interns or dual-learning pupils on a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Interns are assimilated to workers, so the basic safety training must have been followed.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"An intern with a VCA certificate obtained at school, or whose school curriculum demonstrably met the objectives of the basic safety training, can be exempted.","evidenceIds":["e3","e4"]},{"text":"Observation-only interns visiting a site do not perform construction activities, so the training is not legally required (though strongly advised); they must still be informed of the site risks and measures.","evidenceIds":["e5","e6"]},{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"In principle before starting work on the site and at the latest within one month after starting; an exempted intern must still receive the site-specific risk information.","evidenceIds":["e7","e8","e9"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ also says specific rules on young workers apply; they were not read.","The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e13"],"note":"Start of the rule that this FPS Employment FAQ explains, not of the FAQ: art. 50bis of the royal decree of 25 January 2001 was inserted by the royal decree of 7 April 2023, in force 15 April 2023. The archived FAQ is a 2026 version; when each answer was first published is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-562d121f-11db-4a2f-a379-78edf53d6976

- inputSha256: `14cb129906e60a1c1d89de8093951f9faaca5e7439f01fd7bbf3840e34928591`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (context), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (cited), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-562d121f-11db-4a2f-a379-78edf53d6976","kind":"obligation","title":"Basic safety training FAQ (guidance, not law): a user outside joint committee 124 ensures the agency worker has followed the basic safety training of the temporary or mobile sites regulation","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-223d637d5d15c786492c3bd4","quote":"Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:\n1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;\n2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van\ntoepassing zijn:\n1° in een bepaalde sector of onderneming;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"A contractor outside joint committee 124 that uses a temporary agency worker (the user undertaking).","evidenceIds":["e2"]},"action":{"text":"Agency workers are workers, and the user ensures the agency worker has followed the basic safety training described in the regulation on temporary or mobile construction sites.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Law, royal decree of 25 January 2001, art. 50bis, § 2: a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. Stricter rules or practices of a sector or undertaking remain applicable (art. 50ter).","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023). Current force on 8 December 2026 not certified.","The FAQ passages cited name no exemption specific to agency workers; its general answer on timing (in principle before the work on the site starts, at the latest within one month) is not recorded here. The presumption of art. 50bis, § 2 is cited from royal-decree-2001-01-25 (Justel text consolidated to 18 April 2023); later amendments of the decree were not checked.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e7"],"note":"Start of the rule that this FPS Employment FAQ explains, not of the FAQ: art. 50bis of the royal decree of 25 January 2001 was inserted by the royal decree of 7 April 2023, in force 15 April 2023. The archived FAQ is a 2026 version; when each answer was first published is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002-recopy-2026-12 p-f48006e290af3d316467fcbf (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 10. Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-c4683509efbd2f7a14b3bff5 (cited by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 11. Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens.
Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte.
De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling.
HOOFDSTUK IV. - Toezicht.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d4631a2ca2e563c7240151e (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 12. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 96, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK IVbis. - <Ingevoegd bij W 2002-12-24/31, 205art. ; Inwerkingtreding : 01-01-2003> Strafbepalingen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-371f255e-45f2-42fe-afd7-792b08a1b634, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (cited by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-4a0d41b744b731813a52d157 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initiële toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e74d69280d4e4abef0f43563 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren vóór 1 januari 2004.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-aa67cabb87bb556af21aff77 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d9dd2329f1d5d5dfc0d6ebe (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werknemers.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 2.Voor de toepassing van dit besluit worden gelijkgesteld met :
1° werknemers :
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;
c) [2 de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;]2
[1 d) [3 de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;]3
e) [3 de personen bedoeld in artikel 1ter van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg van en naar het werk en voor beroepsziekten in de overheidssector.]3.]1
2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving.
----------
(1)<KB 2013-01-14/05, art. 1, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2014-05-15/02, art. 25, 014; Inwerkingtreding : 01-07-2015>
(3)<W 2018-12-21/49, art. 22, 021; Inwerkingtreding : 01-01-2020>
```

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-3acbd24a28a2bdcbe73d4688 (context by lk-c488298d-5570-48e2-bc30-45b080afd54f, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9bis.<Ingevoegd bij W 2002-12-24/31, art. 204; Inwerkingtreding : 01-01-2003> [4 § 1.]4 De werkgever verricht de in dit besluit bedoelde aangiften langs elektronische weg, in de vorm en volgens de nadere regelen bepaald door de instelling.
[1 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 7 bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, toe te staan de in artikel 7 bedoelde gegevens en de aanpassingen ervan in toepassing van artikel 9ter, derde lid, te raadplegen;
2° om aan de werkgevers bedoeld in artikel 7 toe te staan het aantal [3 uren]3 te raadplegen waarop de student nog kan worden tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969.]1
[2 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 5bis, § 3, bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969, toe te staan de in artikel 5bis, § 3, bedoelde gegevens te consulteren;
2° om aan de werkgevers bedoeld in artikel 5bis, § 3, toe te staan het aantal dagen waarop de gelegenheidswerknemer nog kan worden tewerkgesteld in het statuut als bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969 te consulteren, evenals het aantal dagen waarop hij zelf nog gelegenheidswerknemers tewerk kan stellen overeenkomstig artikel 31ter van hetzelfde koninklijk besluit van 28 november 1969.]2
[4 § 2. Een elektronische toepassing wordt door de Rijksdienst voor Sociale Zekerheid ter beschikking gesteld:
1° om aan de werknemers bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan de in artikel 7/2 van dit besluit bedoelde gegevens te raadplegen;
2° om aan de werkgevers die een werknemer tewerkstellen bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan het aantal uren te raadplegen waarop hun werknemer nog kan worden tewerkgesteld.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]4
----------
(1)<W 2011-07-28/07, art. 4, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2013-11-11/01, art. 3, 012; Inwerkingtreding : 01-10-2013>
(3)<W 2016-12-01/13, art. 2,2°, 016; Inwerkingtreding : 01-12-2016>
(4)<W 2022-03-17/11, art. 2, 023; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-46ec6ae27090d7d094a5af1c (cited by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9ter.<ingevoegd bij W 2005-07-20/41, art. 100 ; Inwerkingtreding : 01-07-2005> De gegevens inzake arbeidstijd bedoeld in [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt ten opzichte van het einduur dat werd aangegeven bij het begin van de dag.
[1 De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969.]1
----------
(1)<W 2011-07-28/07, art. 5, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,3°, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-ac61e8c9cd0d57003c5f7a6f (context by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1° het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2° de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2° niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6°, artikel 6, 2°, artikel 5bis, § 2, 2° en § 3, eerste lid, 1°, artikel 7, 3°, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002-recopy-2026-12 p-35a907dd92427f0c86b72a36 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt. De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding.
De Dimona-aangifte moet verricht worden langs elektronische weg.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e02fbe7f9759104c6ca3c2a8 (context by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 10 regelt de verzending van een Dimona-nummer door de Rijksdienst voor Sociale Zekerheid. Dit nummer kan later worden gebruikt om de aangifte te identificeren, wat de behandeling in geval van wijzigingen en annulaties nog eenvoudiger maakt.
```

### economic-law-code-2013 p-5c62ed7c9ac296db32c19b01 (context by lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7)

```text
Art. XX.55. [1 Schuldvergelijking tussen schuldvorderingen in de opschorting en schulden ontstaan tijdens de opschorting is enkel toegestaan indien deze verknocht zijn.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-f5c134bc65df7d67ced5e3f2 (cited by lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7)

```text
Art. XX.56.[1 � 1. Niettegenstaande enige andersluidende contractuele bepaling maakt de aanvraag of opening van de procedure van gerechtelijke reorganisatie [3 of van overdracht onder gerechtelijk gezag]3 geen einde aan de lopende overeenkomsten noch aan de modaliteiten van hun uitvoering.
De contractuele wanprestatie van de schuldenaar voorafgaand aan de toekenning van de opschorting maakt voor de schuldeiser geen grond uit voor de be�indiging van de overeenkomst, in zoverre de schuldenaar deze wanprestatie ongedaan maakt door de overeenkomst uit te voeren binnen een termijn van vijftien dagen na hiervoor in gebreke te zijn gesteld door de schuldeiser in de opschorting, na de toekenning van de opschorting.
� 2. Vanaf de opening van de procedure kan de schuldenaar evenwel eenzijdig beslissen de uitvoering van zijn contractuele verplichtingen op te schorten voor de duur van de opschorting met een mededeling aan de medecontractant overeenkomstig artikel XX.49, � 1, wanneer de reorganisatie [3 of overdracht]3 van de onderneming zulks noodzakelijkerwijs [3 vereisen]3.
De schuldvordering voor de schade die eventueel verschuldigd zou zijn aan de medecontractant wegens die opschorting, is onderworpen aan de opschorting.
Het recht van de schuldenaar om de uitvoering van zijn contractuele verplichtingen eenzijdig op te schorten, is niet van toepassing op de arbeidsovereenkomsten.
Ingeval de schuldenaar dat recht uitoefent, kan de medecontractant de uitvoering van zijn eigen contractuele verplichtingen opschorten. Hij kan evenwel geen einde maken aan de overeenkomst enkel en alleen op grond van de eenzijdige opschorting van de uitvoering ervan door de schuldenaar.
� 3. De [2 schadebedingen]2, met inbegrip van bedingen tot verhoging van de rentevoet, die ertoe strekken op forfaitaire wijze de potenti�le schade te dekken geleden door het niet nakomen van de hoofdverbintenis, blijven zonder gevolg tijdens de periode van opschorting en tot de integrale uitvoering van het reorganisatieplan ten aanzien van de in het plan opgenomen schuldeisers. De schuldeiser kan evenwel de werkelijke door de niet-naleving van de hoofdverbintenis geleden schade opnemen in zijn schuldvordering in de opschorting.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2022-04-28/25, art. 23, 118; Inwerkingtreding : 01-01-2023>
(3)<W 2023-06-07/07, art. 77, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-1c5da374ee980171a78bd886 (context by lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7)

```text
Art. XX.57. [1 Een schuldvordering die voortvloeit uit lopende overeenkomsten met opeenvolgende prestaties, met inbegrip van de contractueel verschuldigde rente, is niet onderworpen aan de opschorting in de mate dat zij betrekking heeft op prestaties verricht nadat de procedure open is verklaard.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.147.[1 � 1. [2 Koppelverkoop is verboden. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om de consument te verplichten in het raam van het sluiten van een kredietovereenkomst, een andere overeenkomst te ondertekenen bij de kredietgever, de kredietbemiddelaar of een door hen aangewezen derde, tenzij het een gebundelde verkoop betreft.]2
[3 � 1/1. De voorwaardelijke vermindering op de kost van het krediet, en in het bijzonder op de debetrentevoet, toegekend in het raam van een gebundelde verkoop is enkel toegestaan voor een van de verzekeringen bedoeld in artikel VII.146, � 1, tweede lid, zonder dat het noodzakelijk een aangehecht contract moet zijn, en voor een betaalrekening als bedoeld in artikel I.9, 8�.
De voorwaardelijke vermindering wordt voor elke voorwaarde afzonderlijk aangeboden en in de kredietovereenkomst vastgelegd.
De kredietgever of, in voorkomend geval, de kredietbemiddelaar mag de consument geen bemiddelaar voor de aangeduide dienstverlener opleggen om de voorwaardelijke vermindering van een gebundelde verkoop bij het sluiten van de kredietovereenkomst te kunnen behouden.
In het raam van een voorwaardelijke vermindering is de kredietgever verplicht het verlaagde tarief van de kredietovereenkomst zonder extra kosten te handhaven indien de consument gebruik maakt van zijn recht om te veranderen naar een dienstverlener van zijn keuze:
1� na het eerste derde deel van de duur van de kredietovereenkomst;
2� voor het eerste derde deel van de duur van de kredietovereenkomst, indien gedurende die periode:
a) de verzekeraar een tariefverhoging toepast, met dien verstande dat de toepassing van de ABEX-index op de verzekerde waarde geen tariefverhoging vormt in de betekenis van deze bepaling;
b) de verzekering bedoeld in het eerste lid is opgezegd nadat een schadegeval is ontstaan;
c) de consument de kaderovereenkomst van zijn betaalrekening, die deel uitmaakt van de gebundelde verkoop die recht geeft op een voorwaardelijke vermindering, be�indigt in het raam van een overstapdienst betaalrekeningen als bepaald in boek VII, titel 3, hoofdstuk 9/1.
De duur van de kredietovereenkomst in het vierde lid betreft de oorspronkelijk overeengekomen duur vanaf de ondertekening van de kredietovereenkomst.
De consument handhaaft de domicili�ring die de betaling van de termijnbedragen op de vervaldata van zijn kredietovereenkomst waarborgt indien dit een voorwaarde is van de kredietovereenkomst.
De kredietovereenkomst vermeldt vanaf wanneer de consument kan veranderen van dienstverlener van elke verzekering en van de betaalrekening die deel uitmaakt van de gebundelde verkoop bedoeld in het vierde lid, met behoud van het verlaagde tarief.
De kredietgever is gehouden de consument tijdens de duur van de kredietovereenkomst de exacte datum van het eerste derde deel van de duur van de kredietovereenkomst bedoeld in het vierde lid mee te delen op diens eenvoudig verzoek.
De vermelding in het zevende lid en de plicht van de kredietgever in het achtste lid staan duidelijk en beknopt in de buurt van het verlaagde tarief bedoeld in het vierde lid.]3
[2 � 1/2. Indien de kredietgever, of, in voorkomend geval, de kredietbemiddelaar, het afsluiten van een nevendienst of een aangehecht contract bedingt, is hij gehouden de door de consument voorgestelde dienstverlener, die verschillend is van de dienstverlener die werd verkozen door de kredietgever, te aanvaarden, indien die een gelijkwaardige nevendienst aanbiedt of, in voorkomend geval, een gelijkwaardig aangehecht contract aanbiedt voor eenzelfde of een lagere prijs. De kredietgever stelt de consument zo spoedig mogelijk en uiterlijk binnen dertig kalenderdagen na ontvangst van het verzoek van de consument op een duurzame drager in kennis van zijn besluit tot aanvaarding of weigering van de dienstverlener, voorgesteld door de consument. Elke beslissing tot weigering door de kredietgever van de dienstverlener, voorgesteld door de consument, is expliciet en omvat de volledige motivering van de weigering alsook, in voorkomend geval, de ontbrekende informatie en garanties. De bewijslast dat de consument de vrije keuze heeft gehad met betrekking tot het sluiten van ieder nevendienstovereenkomst, die bijkomend met de kredietovereenkomst wordt gesloten, komt toe aan de kredietgever en de kredietbemiddelaar.]2
� 2. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om bij het sluiten van een kredietovereenkomst, van de consument te bedingen om het ontleende kapitaal, geheel of gedeeltelijk, in pand te geven, of om het, geheel of gedeeltelijk, te bestemmen als deposito of voor de aankoop van effecten of andere financi�le instrumenten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2023-11-05/07, art. 21, 123; Inwerkingtreding : 01-06-2024>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.89. [1 � 1. Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410, � 1, van het Gerechtelijk Wetboek, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Afdeling 5. - [1 Uitvoering van de kredietovereenkomst.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan nie
[... 2084 characters]
racht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 28bis.<Ingevoegd bij KB 2004-12-27/41, art. 6; Inwerkingtreding : onbepaald > De aanzegging bedoeld in artikel 28, 1°, bevat, op straffe van nietigheid, het aangifteformulier voor kind ten laste, waarvan het model bepaald is door de Minister van Justitie.
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-e28fad42-2512-4d0b-b508-050150199e3f)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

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

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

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

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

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
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e, lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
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

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (context by lk-c66770c6-cd4f-48cf-88e2-529996182bb1)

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

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (cited by lk-c66770c6-cd4f-48cf-88e2-529996182bb1)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (context by lk-c66770c6-cd4f-48cf-88e2-529996182bb1)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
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

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e, lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e, lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e, lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e, lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022.
Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:
1° ‘werken’:
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden:
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-ee080b26-0863-4af3-a6da-350cefcdcb2e, lk-2375598e-871e-4bff-9d72-627d3a613591)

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

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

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

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-042bdc67-3661-43d1-91a6-9181240af3f3, lk-562d121f-11db-4a2f-a379-78edf53d6976)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

