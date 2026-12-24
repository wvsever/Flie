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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 0d72445ec9309e56d77350f30ae9a7ed4b09ed03"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 0d72445ec9309e56d77350f30ae9a7ed4b09ed03"
 }
]
```

## lk-5911cf88-dcb7-4f65-847b-939adb14c723

- inputSha256: `6cacf8696786dc4b0757f66de76aecdad98ff013d718c21cb3a081de3ff7b34e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-973ef77545704b99a006f985 (context), flemish-vlarel-2010/p-c2e52a9041e9e6698f0693f9 (cited), flemish-vlarel-2010/p-1d38b99ade3ee9fdcc16de03 (cited), flemish-vlarel-2010/p-11c21afcd42298f0121a4475 (cited), flemish-vlarel-2010/p-e6ae504d7bd697e413952ea6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5911cf88-dcb7-4f65-847b-939adb14c723","kind":"obligation","title":"VLAREL art. 40/1, 2°, 8° and 9° (wording from 26 November 2022): a recognised refrigeration technician gives the owner or manager of a stationary refrigeration installation or heat pump with fluorinated greenhouse gases or ozone-depleting substances a copy of the registrations of each initial installation or change of charge or refrigerant, each top-up or recovery (type, quantity, date, reason, technician's name and recognition number, company), each leak check, the nominal charge if unknown and each decommissioning, and enters them in the installation logbook where applicable; for refrigeration units on refrigerated trucks and trailers he keeps comparable registrations for at least five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :\n1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :\n1) het type koelmiddel;\n2) de hoeveelheid, uitgedrukt in metrische eenheid;\n3) de datum van bijvulling of aftapping;\n4) de reden van bijvulling of aftapping;\n5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :\n1) de datum van de lekkagecontrole;\n2) een beschrijving en de resultaten van de uitgevoerde controles;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"e) bij een buitendienststelling :\n1) de datum van de buitendienststelling;\n2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-11c21afcd42298f0121a4475","versionStart":"2022-11-26","quote":"9° houdt de registraties als vermeld in punt 8° ten minste vijf jaar bij."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"ART 40/1. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration technician (art. 6, 2°, e)).","evidenceIds":["e10","e1"]},"action":{"text":"Give the owner or manager of the stationary refrigeration installation or heat pump a copy of the prescribed registrations and, where applicable, note them in the installation logbook.","evidenceIds":["e1"]},"conditions":[{"text":"At initial installation or a change of nominal charge or refrigerant type: nominal charge in metric units and, for fluorinated gases, in tonnes CO2 equivalent; refrigerant type; use of recycled or reclaimed gas; technician's name and recognition number; the company's name and recognition number.","evidenceIds":["e2"]},{"text":"At each top-up or recovery: refrigerant type, quantity, date, reason, technician's name and recognition number, the company where applicable, and for installations under VLAREM II art. 5.16.3.3, § 5, the relative leak loss after each top-up.","evidenceIds":["e3","e4"]},{"text":"At each leak check under art. 4 of Regulation 517/2014 or art. 23 of Regulation 1005/2009: date, description and results, and the technician; the nominal charge if it is not known; at decommissioning: date, recovery and disposal measures, technician and company.","evidenceIds":["e5","e6","e9"]},{"text":"For refrigerated trucks and trailers with a refrigeration unit containing fluorinated gases, comparable registrations go to the vehicle's owner or manager.","evidenceIds":["e7"]}],"timing":[{"text":"The registrations for refrigerated trucks and trailers are kept by the technician for at least five years.","evidenceIds":["e8"]}],"limitations":["The text says when each registration is made (at installation, top-up, leak check, decommissioning) but sets no deadline for handing the copy to the owner.","Leak-check frequency and logbook duties of the operator are in VLAREM II and the EU F-gas regulation, not in VLAREL.","A job record in Flie could hold these fields as the company's own work data; the legal content of the record must be checked by the company.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e11"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 40/1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-28e325e8-cafb-4e95-b49d-65342ba0d1e1

- inputSha256: `111c5deb634cacb22085ee9d47eaa55b2d73d49677549511bd22bd6ecf6f08c6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context), flemish-vlarel-2010/p-9721f385ca54db1d26de835a (cited), flemish-vlarel-2010/p-aa235cd6f480df350cf8e847 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28e325e8-cafb-4e95-b49d-65342ba0d1e1","kind":"obligation","title":"VLAREL art. 49, third sentence (wording from 10 July 2021): a recognised laboratory keeps the reports and other documents it delivers for at least five years and keeps them available to the competent division and the Flemish reference laboratory","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"De verslagen en andere documenten worden gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"ART. 49. (vanaf 2021-07-10)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"ART. 49. (vanaf 2021-07-10)"}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, for the reports and other documents it delivers.","evidenceIds":["e1"]},"action":{"text":"Keeps the reports and other documents for at least five years and keeps them available to the competent division and the reference laboratory of the Flemish Region.","evidenceIds":["e1"]},"timing":[{"text":"At least five years; the text does not say from which moment the period runs (unknown).","evidenceIds":["e1"]},{"text":"Art. 49 wording in force from 10 July 2021.","evidenceIds":["e2"]}],"quantities":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The retention period binds the laboratory; how long the construction company itself must keep the reports it receives follows from VLAREM II, VLAREBO or the permit and is not covered here.","The keeping of the underlying sampling, measurement and analysis data (art. 50, § 1, at least three years) is a separate record split from the same original.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-16: split from the compound record lk-15e067d6-aac1-4b3b-8033-62330dffb7f4, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined three independently amendable laboratory duties (art. 49 marking, art. 49 five-year retention, art. 50, § 1 three-year data retention); this record states the art. 49 five-year retention of reports and other documents. Quotations re-checked against the archived VLAREL text; art. 49 (from 10 July 2021) and art. 50 (from 5 September 2016) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15e067d6-aac1-4b3b-8033-62330dffb7f4","evidenceIds":["e1"],"note":"Atomic successor: art. 49, third sentence (five-year retention of reports and other documents)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-07-10","evidenceIds":["e3"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 49. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b851df6-f271-4151-9f1b-afcb4aca9c53

- inputSha256: `c550ba6c77b898bcb4349c82910c864f7ec398cab1160664873af38b651c78a8`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context), flemish-vlarel-2010/p-9721f385ca54db1d26de835a (cited), flemish-vlarel-2010/p-aa235cd6f480df350cf8e847 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b851df6-f271-4151-9f1b-afcb4aca9c53","kind":"obligation","title":"VLAREL art. 49, first and second sentences (wording from 10 July 2021): a recognised laboratory puts a recognition logo on the reports and other documents it delivers and states clearly for which samplings, measurements, tests and analyses performed it is recognised and for which it is not; the minister can set the logo in the compendia of art. 45, § 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"Het erkenningslogo kan door de minister vastgesteld worden in de compendia, vermeld in artikel 45, § 1."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"ART. 49. (vanaf 2021-07-10)"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-9721f385ca54db1d26de835a","versionStart":"2021-07-10","quote":"ART. 49. (vanaf 2021-07-10)"}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, for the reports and other documents it delivers.","evidenceIds":["e1"]},"action":{"text":"Puts a recognition logo on its reports and other documents and states clearly for which of the samplings, measurements, tests and analyses performed it is recognised and for which it is not.","evidenceIds":["e1"]},"conditions":[{"text":"The minister can set the recognition logo in the compendia of art. 45, § 1.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 49 wording in force from 10 July 2021.","evidenceIds":["e3"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","For a construction company, a laboratory report on dewatering water, excavated soil or a waste stream shows on its face which results fall under the recognition; a human can use that statement when deciding whether the report meets a VLAREM II, VLAREBO or permit requirement for a recognised laboratory. Flie may store the report and let the company mark it, but must not read the statement automatically as proof of compliance.","The minimum content of each report (art. 50, § 2) and the statement of outsourcing (art. 53) are stated in lk-a0a759a6-0755-47bd-8239-9e98f5d5527b; the keeping of reports (art. 49, third sentence) and of the underlying data (art. 50, § 1) are separate records split from the same original.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-16: split from the compound record lk-15e067d6-aac1-4b3b-8033-62330dffb7f4, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined three independently amendable laboratory duties (art. 49 marking, art. 49 five-year retention, art. 50, § 1 three-year data retention); this record states the art. 49 marking duty (logo and recognised/non-recognised scope). Quotations re-checked against the archived VLAREL text; art. 49 (from 10 July 2021) and art. 50 (from 5 September 2016) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15e067d6-aac1-4b3b-8033-62330dffb7f4","evidenceIds":["e1"],"note":"Atomic successor: art. 49, first and second sentences (recognition logo and statement of the recognised scope on reports)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-07-10","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 49. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fdc46a93-3bcf-418c-a595-e948a00606d7

- inputSha256: `4da7682954529bebb0e288a545e97ca38e29308b5a67a2bcf49e6c99024ebc5b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-b0742bf4b13ffe39e5225459 (cited), flemish-vlarel-2010/p-1af57f3051fc717d3181d90c (cited), flemish-vlarel-2010/p-82bf3045af04f4191d993bec (context), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fdc46a93-3bcf-418c-a595-e948a00606d7","kind":"obligation","title":"VLAREL art. 50, § 1 (wording from 5 September 2016): a recognised laboratory records all useful data of samplings, measurements, tests and analyses and keeps them so that both the course of the operations and the way the results were obtained can be checked, for at least three years, available to the competent division and the Flemish reference laboratory","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1af57f3051fc717d3181d90c","versionStart":"2016-09-05","quote":"Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1af57f3051fc717d3181d90c","versionStart":"2016-09-05","quote":"Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b0742bf4b13ffe39e5225459","versionStart":"2016-09-05","quote":"ART. 50. (vanaf 2016-09-05)"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b0742bf4b13ffe39e5225459","versionStart":"2016-09-05","quote":"ART. 50. (vanaf 2016-09-05)"}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5° (art. 50 sits in the chapter on the recognised laboratory; the paragraph itself is worded in the passive).","evidenceIds":["e1","e3"]},"action":{"text":"Records all data of the samplings, measurements, tests and analyses that can be useful and keeps them in such a way that a check is possible both of the course of the operations and of the way the results were obtained; keeps them available to the competent division and the reference laboratory of the Flemish Region.","evidenceIds":["e1","e2"]},"timing":[{"text":"At least three years; the text does not say from which moment the period runs (unknown).","evidenceIds":["e2"]},{"text":"Art. 50 wording in force from 5 September 2016.","evidenceIds":["e3"]}],"quantities":[{"text":"At least three years.","evidenceIds":["e2"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The retention period binds the laboratory; how long the construction company itself must keep data or reports follows from VLAREM II, VLAREBO or the permit and is not covered here.","Art. 50, § 2 (minimum content of each report) is stated in lk-a0a759a6-0755-47bd-8239-9e98f5d5527b; the art. 49 duties (marking, five-year retention of reports) are separate records split from the same original.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","LR5 improvement 2026-12-16: split from the compound record lk-15e067d6-aac1-4b3b-8033-62330dffb7f4, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined three independently amendable laboratory duties (art. 49 marking, art. 49 five-year retention, art. 50, § 1 three-year data retention); this record states the art. 50, § 1 duty to keep the underlying data for at least three years. Quotations re-checked against the archived VLAREL text; art. 49 (from 10 July 2021) and art. 50 (from 5 September 2016) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15e067d6-aac1-4b3b-8033-62330dffb7f4","evidenceIds":["e1"],"note":"Atomic successor: art. 50, § 1 (keeping of useful sampling, measurement, test and analysis data for at least three years)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 50. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c

- inputSha256: `3f448b13a407e4658d0318e0bf49c64acb280300f180971af4a9a0ca523c4486`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-117649a370696673d14a956e (cited), flemish-vlarel-2010/p-8f805f109db337597ee7e2d9 (cited), flemish-vlarel-2010/p-08a14c0f60dad647761fb78b (cited), flemish-vlarel-2010/p-f3b2558ca9c7cc571dcb8111 (context), flemish-vlarel-2010/p-8df62ed7174100cace2313f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c","kind":"prohibition","title":"VLAREL art. 53/5 (independence of a soil remediation expert, wording from 23 January 2025): the recognised soil remediation expert guarantees good-quality work including objective and independent service and may not use its recognition where objective and independent service towards the client, the executor of the soil remediation works or the executor of other measures under the Soil Decree cannot be guaranteed; the expert assesses this by the method in the Soil Decree standard procedures, which list non-exhaustively the cases in which incompatibility is presumed until proven otherwise; the expert may still act if it applies the management measures in those standard procedures","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-8f805f109db337597ee7e2d9","versionStart":"2025-01-23","quote":"De erkende bodemsaneringsdeskundige garandeert een kwaliteitsvolle uitvoering van de werkzaamheden, die ook de objectieve en onafhankelijke uitvoering van de dienstverlening omvat."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-8f805f109db337597ee7e2d9","versionStart":"2025-01-23","quote":"De bodemsaneringsdeskundige kan geen gebruik maken van zijn erkenning als de objectieve en onafhankelijke uitvoering van de dienstverlening ten aanzien van de opdrachtgever of de uitvoerder van de bodemsaneringswerken of de uitvoerder van de andere maatregelen, vermeld in titel II, hoofdstuk VI, van titel III van het Bodemdecreet niet kan worden gewaarborgd."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-8f805f109db337597ee7e2d9","versionStart":"2025-01-23","quote":"De beoordeling of de objectieve en onafhankelijke uitvoering van een dienstverlening kan worden gewaarborgd, gebeurt door de bodemsaneringsdeskundige volgens de werkwijze, opgenomen in de standaardprocedures, vermeld in titel III, hoofdstuk IV tot en met VI, XII en XIII, van het Bodemdecreet."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-8f805f109db337597ee7e2d9","versionStart":"2025-01-23","quote":"De voormelde standaardprocedures bevatten een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de erkende bodemsaneringsdeskundige zich conform het tweede lid in een situatie van onverenigbaarheid bevindt."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-08a14c0f60dad647761fb78b","versionStart":"2025-01-23","quote":"In afwijking van paragraaf 1, tweede lid, kan de bodemsaneringsdeskundige toch gebruik maken van zijn erkenning als hij in het kader van de betrokken dienstverlening toepassing maakt van de beheersmaatregelen, opgenomen in de standaardprocedures, vermeld in paragraaf 1, tweede lid."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-117649a370696673d14a956e","versionStart":"2025-01-23","quote":"ART. 53/5. (vanaf 2025-01-23)"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-117649a370696673d14a956e","versionStart":"2025-01-23","quote":"ART. 53/5. (vanaf 2025-01-23)"}],"actor":{"text":"A recognised soil remediation expert (VLAREL art. 6, 6°).","evidenceIds":["e1"]},"action":{"text":"May not use its recognition where objective and independent service towards the client, the executor of the soil remediation works or the executor of other Soil Decree measures cannot be guaranteed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The expert assesses independence by the method in the Soil Decree standard procedures, which list non-exhaustively the cases where incompatibility is presumed until proven otherwise.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The expert may still use its recognition if it applies the management measures set out in those standard procedures for the service concerned.","evidenceIds":["e5"]}],"timing":[{"text":"Wording in force from 23 January 2025.","evidenceIds":["e6"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The standard procedures that list the presumed incompatibilities and the management measures are not archived; a construction company that executes soil remediation works or other measures, or belongs to the same group as the soil remediation expert it hires, cannot tell from this text alone whether a presumed incompatibility applies. Flie must leave that judgement to a human and the expert.","The cross-reference 'titel II, hoofdstuk VI, van titel III van het Bodemdecreet' is reproduced as written. The text closes with a stray quotation mark from the amending decree.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/5. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-29ea9932-3392-4318-b95b-95d4acf12d4c

- inputSha256: `0e09b7e75199d418b38ba39ec057441da6f6485e309c35b0681f106aff168766`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29ea9932-3392-4318-b95b-95d4acf12d4c","kind":"obligation","title":"VLAREL art. 53/7, 8° (wording from 26 November 2022): a recognised refrigeration company does what is necessary for the recycling, reclamation or destruction of fluorinated greenhouse gases when a cylinder containing that greenhouse gas must be disposed of","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Do what is necessary for the recycling, reclamation or destruction of the fluorinated greenhouse gases.","evidenceIds":["e3"]},"conditions":[{"text":"Trigger: a cylinder containing that fluorinated greenhouse gas must be disposed of.","evidenceIds":["e3"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 8° names only fluorinated greenhouse gases, not ozone-depleting substances, and only the case where a cylinder with that gas must be disposed of. Other duties for recovered gases or waste are not covered here.","Point 8° does not say when a cylinder must be disposed of or which of the three treatments to choose; both are UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 8°, for fluorinated greenhouse gases in a cylinder to be disposed of. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 8°, for fluorinated greenhouse gases in a cylinder to be disposed of."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e64fd9e-4903-484f-84f9-84586c33aea3

- inputSha256: `c47fd0a9fd416cb8597ec0ecf9a4abff55a7a2d9ffc316507959d4a29e6a3820`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e64fd9e-4903-484f-84f9-84586c33aea3","kind":"obligation","title":"VLAREL art. 53/7, 1° to 3° (wording from 26 November 2022): a recognised refrigeration company ensures that recognition-bound work on stationary refrigeration installations or heat pumps with fluorinated gases or ozone-depleting substances is done by recognised refrigeration technicians, gives the owner or manager a copy of the prescribed registrations, and keeps for at least five years per operator and installation the registrations, the quantities of fluorinated gases purchased (date, supplier), the quantities disposed of (date, carrier, destination) and its written notices of excessive relative leak loss","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;\nd) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e5"]},"action":{"text":"Have recognition-bound work done only by recognised refrigeration technicians; give the owner or manager a copy of the registrations (same content as the technician's, art. 40/1, 2°) and note them in the logbook where applicable; keep the listed records.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A company certified in another language than Dutch, French, German or English holds a translation of its certificate.","evidenceIds":["e4"]}],"timing":[{"text":"Records are kept at least five years: registrations per operator and per installation or heat pump; purchased fluorinated gas quantities with date and supplier; disposed quantities with date, carrier and destination; written notices about exceeding the maximum relative leak loss.","evidenceIds":["e3"]}],"limitations":["The registration content is the same list as in the technician proposition (art. 40/1, 2°); it is not repeated here.","A company using Flie to plan refrigeration jobs might keep these records elsewhere; Flie would hold them only as company data, and the five-year period would have to be weighed against Flie's own retention rules.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2

- inputSha256: `3d2c5015863da24c98c0115ea1f4f1f11c74ee5cdfb7dcd0aeb767a3f8c6272d`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2","kind":"obligation","title":"VLAREL art. 53/7, 5° (wording from 26 November 2022): a recognised refrigeration company shows on request the equipment used to carry out the work covered by the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Show on request the equipment used in carrying out the work covered by the recognition.","evidenceIds":["e3"]},"conditions":[{"text":"Trigger: a request to see the equipment.","evidenceIds":["e3"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 5° does not say who may make the request or within what time the equipment must be shown; both are UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 5°, to show equipment on request. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 5°, to show equipment on request."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a

- inputSha256: `aba2442f9dff70f955e692ba92e1768ca5ebca8cb536597203a208aaf7094f52`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-91d68568c345d21405d3046f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a","kind":"obligation","title":"VLAREL art. 53/7, 4° (wording from 26 November 2022): after every top-up the recognised refrigeration company checks whether the maximum relative leak loss of VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2 was exceeded; if it was and measures are needed, it informs at least the owner or manager in writing of the leak found and proposes measures to take","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;\nd) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"After each top-up, check whether the maximum relative leak loss was exceeded; if so and measures are needed, notify at least the owner or manager in writing of the leak and propose measures.","evidenceIds":["e1","e2"]},"timing":[{"text":"The check is made after every top-up; the written notice is one of the records kept for at least five years.","evidenceIds":["e1","e3"]}],"limitations":["The maximum relative leak-loss values are in VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2, not in VLAREL; they were not read here.","VLAREL sets no deadline for the written notice; 'as soon as found' is not stated.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8dcacc3-07f8-4da1-b071-e05a83298691

- inputSha256: `7b6650e8c38815276ee3ae0d2412e983e68fe92cc6fea38ce5c4cfc950d709a7`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8dcacc3-07f8-4da1-b071-e05a83298691","kind":"obligation","title":"VLAREL art. 53/7, 7° (wording from 26 November 2022): a recognised refrigeration company does everything possible to prevent leakage of fluorinated greenhouse gases or ozone-depleting substances or to keep it to a minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Do everything possible to prevent leakage of fluorinated greenhouse gases or ozone-depleting substances or to keep it to a minimum.","evidenceIds":["e3"]},"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["The text requires 'al het mogelijke' (everything possible): it asks for an effort and does not guarantee that no leak occurs. It does not say which measures are enough; that is UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the leak-prevention duty of art. 53/7, 7°. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the leak-prevention duty of art. 53/7, 7°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-febca227-46b8-43a5-87a1-dba3bbaf7428

- inputSha256: `88ac6cd51c39d196a395133ae80e4c8426d81b166110c41de33d9074863e5abb`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-febca227-46b8-43a5-87a1-dba3bbaf7428","kind":"obligation","title":"VLAREL art. 53/7, 9° (wording from 26 November 2022): a recognised refrigeration company informs the staff concerned about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Inform the staff concerned about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps.","evidenceIds":["e3"]},"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 9° sets no frequency, form or deadline for informing staff; these are UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 9°, to inform staff. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 9°, to inform staff."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 53/7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1de7dd0-70e4-484d-b139-2f293d301d85

- inputSha256: `0da42fc0717033645103cbe319aa6d4bad80352e81d0998b5ec8d58989ede98e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (cited), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (context), flemish-vlarel-2010/p-06cb8a8db25aa51358e0f49c (context), flemish-vlarel-2010/p-97f81b3139c4262e6cef0788 (cited), flemish-vlarel-2010/p-44a5a9eaff3948a206206839 (context), flemish-vlarel-2010/p-1a79116e49d42d1353fa1460 (context), flemish-vlarel-2010/p-34f6a752ec9a67d05d67054f (cited), flemish-vlarel-2010/p-fbce84dc3d40635021318e01 (context), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (context), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (cited), flemish-vlarel-2010/p-ae1f52b55da279a3a17f2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1de7dd0-70e4-484d-b139-2f293d301d85","kind":"obligation","title":"VLAREL art. 53/9, 3° and 4°, with annex 22 (wording from 1 January 2021; annex 22 from 26 November 2022): the recognised inspection body that inspects a refrigeration company under art. 25/4, 4°, issues a certificate within one month after a successful inspection, sends a copy of it to the competent department, and sends the competent department every month an overview of the companies inspected with a favourable result, containing at least the annex 22 data, among them the names and certificate numbers of the company's refrigeration technicians","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"De erkende keuringsinstelling, vermeld in artikel 6, 8° :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-34f6a752ec9a67d05d67054f","versionStart":"2022-11-26","quote":"8° de voor- en achternaam en het certificaatnummer van de koeltechnici;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4e30776d889927fab9d82cd4","versionStart":"2022-11-26","quote":"ART. 54. (vanaf 2022-11-26)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"ART 53/9. (vanaf 2021-01-01)"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"ART 25/4. (vanaf 2016-09-05)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-0235126e-035f-4369-bd17-710737d820c2","evidenceIds":["e3","e5"],"note":"Atomic successor for the inspection body's certificate and monthly-overview duties (art. 53/9, 3° and 4°)."}],"actor":{"text":"A recognised inspection body (keuringsinstelling, art. 6, 8°) that inspects refrigeration companies under art. 25/4, 4°.","evidenceIds":["e1","e2"]},"action":{"text":"After a successful inspection of a refrigeration company, issue a certificate and send a copy to the competent department; every month, send the competent department an overview of the companies inspected with a favourable result.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The monthly overview contains at least the annex 22 data, which include the first and last names and certificate numbers of the company's refrigeration technicians.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Certificate: within one month after the company was inspected with a successful result. Overview: monthly.","evidenceIds":["e3","e5"]}],"limitations":["Art. 53/9, 3°, also requires the certificate to contain at least the annex 24 data, to follow the competent department's instructions and to use a model approved by it; annex 24 is not quoted here. The other points of art. 53/9 (accreditation, inspectors, complaints, attendance of inspections, five-year retention of inspection reports) are not covered by this record.","For a construction or HVAC company this is context: the company being inspected carries no duty under these points; the certificate is the inspection body's output, and the company's recognition by right is in lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-16: split from the compound record lk-0235126e-035f-4369-bd17-710737d820c2 after the blind Opus initial reviews of package lp-51f56700dad27fb6d14ed164 (sessions run-lr5-opus-w16-51f5-a and -b) found that it joined the company's recognition conditions with these duties of a different actor. Only one version of art. 53/9 (from 1 January 2021) is in the archived VLAREL copy.","Research proposition only, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 54, Art. 53/9, Art. 25/4. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-350fb01c-bd2e-4094-9bf9-ddac02c57636

- inputSha256: `bc945c23eadd63dc41b865c092c1e7866919e098469118e2c323d0cfc54a2c04`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (cited), flemish-vlarel-2010/p-ae1f52b55da279a3a17f2396 (cited), flemish-vlarel-2010/p-80e0b26354211fc3aac84364 (cited), flemish-vlarel-2010/p-53bfc4f6df7696101519460c (cited), flemish-vlarel-2010/p-372c0053abd539cade670461 (cited), flemish-vlarel-2010/p-3e03ca736addc830c6cb9b60 (cited), flemish-vlarel-2010/p-929aa433a5e0418aa5ada22d (context), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-350fb01c-bd2e-4094-9bf9-ddac02c57636","kind":"obligation","title":"VLAREL art. 54, §§ 1 to 5 (wording from 26 November 2022): the leading official of the agency or department to which the competent division belongs (or a delegate) may wholly or partly suspend or withdraw a recognition on grounds that include a general or special recognition condition no longer being met, a breach of a general or special use requirement, or incorrect sampling, measurement, test or analysis results found in a check; the competent division first announces the intention by registered letter with reasons and invites the holder to submit a defence and attend a hearing; the decision takes the formalities and defence into account and is served by registered letter, and the holder is told if the procedure is stopped","actor":{"text":"The leading official of the agency or department to which the competent division belongs (or a delegate), with the competent division conducting the procedure.","evidenceIds":["e12","e1","e5"]},"action":{"text":"May wholly or partly suspend or withdraw a VLAREL recognition, deciding after the defence and serving the decision by registered letter.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"One or more of these grounds (alternatives) applies: a general or special recognition condition is no longer met; a general or special use requirement is breached; a check finds incorrect sampling, measurement, test or analysis results.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Prior procedure: the competent division informs the holder by registered letter of the intention to suspend or withdraw, with reasons, and at the same time invites him to submit a defence and attend a hearing.","evidenceIds":["e5"]}],"timing":[{"text":"The decision is served by registered letter; if the procedure is stopped, the holder is informed.","evidenceIds":["e7","e8"]},{"text":"Wording in force from 26 November 2022.","evidenceIds":["e11"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Overlaps lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea, which records art. 54, §§ 1 to 4 and the § 6 effect on technicians' certificates; this record adds the laboratory ground (§ 1, 3°) and the notice when the procedure is stopped (§ 5). That record was outside this improvement's assignment and was not changed; a later merge of the two may be considered.","Point 4° (no remaining employee who passed the ring test, for agricultural soil laboratories under art. 6, 5°, c)) and § 6 (certificates of refrigeration and other technicians and companies suspended or withdrawn with the recognition) concern recognitions outside part B and are not restated; refrigeration technicians and companies are covered by the part A research on VLAREL.","The text does not say what happens to reports a laboratory or expert delivered before or during a suspension; whether such a report can still be used under VLAREM II, VLAREBO or a permit was not researched. Flie should treat the recognition status of a hired laboratory or expert as information the company enters, not as something Flie checks.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Not triggered: a recognition holder against whom no ground of § 1 is found is not exposed to suspension or withdrawal under art. 54; a decision without the prior registered letter and hearing invitation of § 2 does not follow the procedure of art. 54.","The re-application bars of art. 8, 1° and 2°, which the original recorded as quantities of this record, are now lk-73d10082-ebcc-4a4c-8473-346b33111f5c.","LR5 improvement 2026-12-11: split from the compound record lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe, which two blind Opus initial reviews of package lp-50b3572888de8c9d364813c2 (sessions run-lr5-opus-w1-50b3-a and -b, 11 December 2026) found joined independently amendable provisions with different actors or triggers. This record carries only art. 54, §§ 1 to 5. The prior notice and hearing invitation are now a condition, and the title says the grounds 'include' the three stated (minor findings); the original keeps its text, evidence and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"kan de erkenning geheel of gedeeltelijk schorsen of opheffen in een of meer van de volgende gevallen :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"1° er is niet meer voldaan aan een of meer van de algemene of bijzondere erkenningsvoorwaarden;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"2° een of meer van de algemene of bijzondere gebruikseisen van de erkenning wordt geschonden;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"3° bij een controle worden foutieve resultaten vastgesteld bij de monsternemingen, metingen, beproevingen of analyses."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-80e0b26354211fc3aac84364","versionStart":"2022-11-26","quote":"De bevoegde afdeling brengt de erkende persoon met een aangetekende brief op de hoogte van het voornemen om de erkenning volledig of gedeeltelijk te schorsen of op te heffen, met vermelding van de redenen, en nodigt hem tegelijkertijd uit zijn verweermiddelen in te dienen en aanwezig te zijn op een hoorzitting."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-53bfc4f6df7696101519460c","versionStart":"2022-11-26","quote":"neemt een beslissing over de volledige of gedeeltelijke schorsing of opheffing van de erkenning, rekening houdend met de eventueel vervulde formaliteiten en meegedeelde verweermiddelen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-372c0053abd539cade670461","versionStart":"2022-11-26","quote":"Als de erkenning volledig of gedeeltelijk wordt geschorst of opgeheven, betekent de bevoegde afdeling de beslissing met een aangetekende brief aan de persoon in kwestie."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-3e03ca736addc830c6cb9b60","versionStart":"2022-11-26","quote":"Als de procedure tot volledige of gedeeltelijke schorsing of opheffing van de erkenning wordt stopgezet, wordt de erkende persoon daarvan op de hoogte gebracht."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-4e30776d889927fab9d82cd4","versionStart":"2022-11-26","quote":"ART. 54. (vanaf 2022-11-26)"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde,"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-4e30776d889927fab9d82cd4","versionStart":"2022-11-26","quote":"ART. 54. (vanaf 2022-11-26)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe","evidenceIds":["e1","e5"],"note":"Successor for art. 54, §§ 1 to 5 of the compound art. 54 and art. 8 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 54. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea

- inputSha256: `ee18a17638848d9ef81f57fe51c7a24df67d451a6f5f4c50e171b26d8f7f11f4`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (cited), flemish-vlarel-2010/p-ae1f52b55da279a3a17f2396 (cited), flemish-vlarel-2010/p-80e0b26354211fc3aac84364 (cited), flemish-vlarel-2010/p-53bfc4f6df7696101519460c (context), flemish-vlarel-2010/p-372c0053abd539cade670461 (cited), flemish-vlarel-2010/p-3e03ca736addc830c6cb9b60 (context), flemish-vlarel-2010/p-929aa433a5e0418aa5ada22d (cited), flemish-vlarel-2010/p-1a79116e49d42d1353fa1460 (context), flemish-vlarel-2010/p-374cb3122c23187ce7b96d3d (cited), flemish-vlarel-2010/p-fb4a33de1209b7572b17229a (cited), flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (context), flemish-vlarel-2010/p-33593e8815ac7ffd822c2fdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea","kind":"obligation","title":"VLAREL art. 54, §§ 1 to 4 and 6 (wording from 26 November 2022): the head of the competent agency or department may suspend or revoke a recognition wholly or partly if a recognition condition is no longer met or a use requirement is breached, after a registered letter stating the reasons and inviting the holder to submit a defence and attend a hearing; suspending or revoking a refrigeration, fire-protection, switchgear or solvent-equipment technician's recognition also suspends or revokes his certificate of competence by right, and for a refrigeration or fire-protection company also its certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-ae1f52b55da279a3a17f2396","versionStart":"2022-11-26","quote":"§ 1. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, kan de erkenning geheel of gedeeltelijk schorsen of opheffen in een of meer van de volgende gevallen :\n1° er is niet meer voldaan aan een of meer van de algemene of bijzondere erkenningsvoorwaarden;\n2° een of meer van de algemene of bijzondere gebruikseisen van de erkenning wordt geschonden;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-80e0b26354211fc3aac84364","versionStart":"2022-11-26","quote":"§ 2. De bevoegde afdeling brengt de erkende persoon met een aangetekende brief op de hoogte van het voornemen om de erkenning volledig of gedeeltelijk te schorsen of op te heffen, met vermelding van de redenen, en nodigt hem tegelijkertijd uit zijn verweermiddelen in te dienen en aanwezig te zijn op een hoorzitting."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-372c0053abd539cade670461","versionStart":"2022-11-26","quote":"§ 4. Als de erkenning volledig of gedeeltelijk wordt geschorst of opgeheven, betekent de bevoegde afdeling de beslissing met een aangetekende brief aan de persoon in kwestie."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-929aa433a5e0418aa5ada22d","versionStart":"2022-11-26","quote":"§ 6. Bij een schorsing of opheffing van de erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), of technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), wordt ook het certificaat van bekwaamheid, uitgereikt door een opleidingscentrum als vermeld in artikel 6, 4°, h) tot en met k), van rechtswege geschorst, respectievelijk opgeheven."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-929aa433a5e0418aa5ada22d","versionStart":"2022-11-26","quote":"Bij een schorsing of opheffing van de erkenning als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), of bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), wordt ook het certificaat, uitgereikt door een keuringsinstelling als vermeld in artikel 6, 8°, of de leidinggevende ambtenaar van het agentschap of het departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, van rechtswege geschorst, respectievelijk opgeheven."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-fb4a33de1209b7572b17229a","versionStart":"2011-01-01","quote":"§ 1. Het gebruik van de erkenning, met inbegrip van de erkenning van rechtswege, is onderworpen aan de naleving van de algemene en bijzondere gebruikseisen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4e30776d889927fab9d82cd4","versionStart":"2022-11-26","quote":"ART. 54. (vanaf 2022-11-26)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-374cb3122c23187ce7b96d3d","versionStart":"2011-01-01","quote":"ART. 33. (vanaf 2011-01-01)"}],"actor":{"text":"The head of the agency or department of the competent authority (or a delegate), acting on a recognised technician or company of the categories in this research.","evidenceIds":["e1"]},"action":{"text":"May suspend or revoke the recognition, wholly or partly, when a general or special recognition condition is no longer met or a general or special use requirement is breached.","evidenceIds":["e1"]},"conditions":[{"text":"The use of a recognition, including a recognition by right, is subject to the general and special use requirements.","evidenceIds":["e6"]},{"text":"Before deciding, the competent authority informs the holder by registered letter of the intention and reasons and invites a defence and attendance at a hearing; the decision is served by registered letter.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Suspension or revocation of a refrigeration, fire-protection, switchgear or solvent-equipment technician's recognition suspends or revokes his certificate of competence by right; for a refrigeration or fire-protection company, its certificate is suspended or revoked by right.","evidenceIds":["e4","e5"]}],"limitations":["Part B of this research covers the general procedure, supervision and sanctions. This proposition records the authority's discretionary power to suspend or revoke a recognition (art. 54, § 1: 'kan ... schorsen of opheffen'), the procedure of §§ 2 and 4, and the effect by right on the certificates of the categories in part A (§ 6). It is filed under the kind 'obligation' because the schema has no kind for a power; § 1 creates no duty to suspend or revoke.","No time limits for the hearing or decision were found in art. 54; art. 54, § 1, 3° and 4° concern laboratories.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-11: rewrote the first limitation to match the title and state that art. 54, § 1 grants a discretionary power, not an obligation (record kind unchanged). The formal review no longer binds this wording and was cleared.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 54, Art. 33. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88

- inputSha256: `95e20e125376b2f3dbb4a19153003bbbfd33d68a6c9b1e1a8caeb400750cf867`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-3caf20b1616d3c6ce8fc069b (cited), flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (cited), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (context), flemish-vlarel-2010/p-642778fa3541c677c557c503 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88","kind":"obligation","title":"VLAREL art. 58/1, § 1 (wording from 1 July 2024): the competent division may at any time have a central heating appliance that a recognised technician inspected before first use or maintained under the decree on the maintenance and inspection of central heating appliances checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of all maintenance certificates issued each year is checked","actor":{"text":"The competent division (with an inspection body it designates).","evidenceIds":["e1"]},"action":{"text":"May at any time have a central heating appliance inspected before first use or maintained by a recognised technician checked by a designated inspection body; each year a random selection of at least a statistically relevant percentage of all maintenance certificates issued is checked.","evidenceIds":["e1","e2"]},"timing":[{"text":"At any time ('op ieder moment'); the certificate sample is drawn from the certificates issued each year.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least a statistically relevant percentage of all maintenance certificates issued each year; no figure is given.","evidenceIds":["e2"]}],"limitations":["A power and control duty of the authority, not a duty of the technician. The text does not say who draws the random selection or what percentage is 'statistically relevant'.","Fuel-oil tanks checked, maintained or taken out of use by a recognised fuel-oil technician are covered by art. 58/1, § 3 (passage p-1c57a4c977ef2c4e79620047), not by § 1; § 3 is not stated here.","Not triggered: a heating appliance that is not a central heating appliance, or that was not inspected or maintained by a recognised technician, is outside § 1.","LR5 improvement 2026-12-11: split from the compound record lk-c3417750-f65e-4015-b5cd-b6cf03225173, which two blind Opus initial reviews of package lp-50b3572888de8c9d364813c2 (sessions run-lr5-opus-w1-50b3-a and -b, 11 December 2026) found joined independently amendable provisions with different actors or triggers. This record carries only art. 58/1, § 1, the authority's control power that the original recorded as a condition of the technician's duties (MAJOR finding of review a, minor finding of review b); the original keeps its text, evidence and history.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-b45c4a293b17f42b460d83d3","versionStart":"2024-07-01","quote":"§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b45c4a293b17f42b460d83d3","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-3caf20b1616d3c6ce8fc069b","versionStart":"2024-07-01","quote":"ART. 58/1. (vanaf 2024-07-01)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-c3417750-f65e-4015-b5cd-b6cf03225173","evidenceIds":["e1","e2"],"note":"Separate record for the authority's control power under art. 58/1, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 58/1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a4da931-4426-4ac5-87c2-a235d6236a83

- inputSha256: `771cbea7967e7118b1fef6ca0453a07df5b21c9c496da0abf0ca28a91a406a58`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-eec6b26d15613f505dd4f0a5 (cited), flemish-vlarel-2010/p-1921b3b3cb2c3beb7a945231 (cited), flemish-vlarel-2010/p-62024b489daedb4a09c78691 (cited), flemish-vlarel-2010/p-b814c505a155fb26bf559d29 (cited), flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4da931-4426-4ac5-87c2-a235d6236a83","kind":"reference","title":"VLAREL annex 1, training programmes for liquid-fuel and gaseous-fuel technicians (wording from 1 July 2024): the technical training must cover the presence of asbestos-containing material in and around boilers and heating pipes, including what asbestos is, its health risks, how to recognise it, what to do when it is found, the need for working on and removing it, personal protective equipment and useful websites","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1921b3b3cb2c3beb7a945231","versionStart":"2024-07-01","quote":"25° de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b814c505a155fb26bf559d29","versionStart":"2024-07-01","quote":"c) de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-eec6b26d15613f505dd4f0a5","versionStart":"2024-07-01","quote":"De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-62024b489daedb4a09c78691","versionStart":"2024-07-01","quote":"De technische opleiding gasvormige brandstof, module GI, omvat 96 uur"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-eec6b26d15613f505dd4f0a5","versionStart":"2024-07-01","quote":"ART. 58/2. (vanaf 2024-07-01)"}],"actor":{"text":"Training centres recognised for liquid-fuel and gaseous-fuel technicians, and through them the technicians trained there.","evidenceIds":["e3","e4"]},"action":{"text":"Include in the technical training the presence of asbestos-containing material in and around boilers and heating pipes: what it is, health risks, occurrence, recognition, what to do on finding it, the need for working on and removing it, personal protective equipment and useful websites.","evidenceIds":["e1","e2"]},"limitations":["VLAREL has no recognition category for asbestos removal or asbestos inventories as far as the saved copy shows: a full-text search of the archived VLAREL for 'asbest' gives hits only in the two training programmes quoted here and in laboratory packages L.15, MA.7, A.7 and B.4 of annex 3 (part B), and none in art. 6 in its versions to 10 December 2026, from 11 December 2026 and from 1 January 2027. This absence cannot be quoted and is not a claim of this proposition; asbestos removal and inventories are regulated elsewhere (federal worker-protection law and the Flemish materials decree), not checked here.","Training content is not a duty of the technician at work; it shows only what a recognised heating technician was taught.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The annex 1 passages quoted (wording from 1 July 2024) have no later version in the saved Codex copy (checked 10 December 2026).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 58/2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8

- inputSha256: `48a1cca0de1abf3574c9f41c90b9aeaff5ba9c603956cc4ba91e93b1f3086ee0`
- dependencyDigests: `{"lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2": "fc964fb7b5c7084af85988e53e9375e9914473ffd883a407d4a5936df11793b7"}`
- passages: flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (cited), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8","kind":"prohibition","title":"VLAREM II art. 1.3.1.1, § 1, second subparagraph (version from 1 April 2019): no one may carry out the sampling, measurements, tests and analyses referred to in the general and sectoral environmental conditions and special permit conditions without holding the recognition, as the case may be under VLAREL annex 3, 1° (water laboratory), annex 3, 2° (air laboratory) or annex 4 (expert in containers for gases or dangerous substances)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ed6edf26a1bee103b19837","versionStart":"2019-04-01","quote":"§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ed6edf26a1bee103b19837","versionStart":"2019-04-01","quote":"Niemand mag die monsternemingen, metingen, beproevingen en analyses uitvoeren zonder daarvoor in het bezit te zijn van een erkenning, in voorkomend geval als vermeld in :\n1° in bijlage 3, 1°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline water;\n2° in bijlage 3, 2°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline lucht;\n3° in bijlage 4, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"}],"actor":{"text":"Anyone who takes samples or carries out measurements, tests or analyses referred to in VLAREM II's general and sectoral environmental conditions and in special permit conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Does not carry out those sampling operations, measurements, tests and analyses without holding the applicable recognition.","evidenceIds":["e2"]},"conditions":[{"text":"The recognition is, as the case may be, the one listed in VLAREL annex 3, 1° (laboratory in the discipline water), annex 3, 2° (laboratory in the discipline air) or annex 4 (environmental expert in the discipline containers for gases or dangerous substances).","evidenceIds":["e2"]},{"text":"Only the sampling, measurements, tests and analyses referred to in the general and sectoral environmental conditions and the special permit conditions are covered.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-c9826de5-f288-4254-b297-c9a715f62071 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the § 1 prohibition. The earlier record extended the 'must hold the recognition' wording to the § 3 waste or soil expert; § 3 is a definition only (lk-87343708-74d4-4070-8fd9-706591956b0e).","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 1.3.1.1: passages p-8e35dbc8edb9d8823f992a70 and p-e7e5c37e66e1a150d24f946c) list art. 1.3.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","The duty rests on the person or laboratory doing the work, not on a company that hires it. VLAREL annexes 3 and 4 were not read for this record. Flie must not mark a laboratory or expert as recognised on the basis of company-entered data.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9826de5-f288-4254-b297-c9a715f62071","evidenceIds":["e2"],"note":"Atomic successor for the § 1 prohibition without recognition."},{"type":"DEPENDS_ON","target":"lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2","evidenceIds":["e1"],"note":"The prohibition applies to the operations for which § 1 defines the water and air laboratories (lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e3"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 1.3.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2

- inputSha256: `fc964fb7b5c7084af85988e53e9375e9914473ffd883a407d4a5936df11793b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (cited), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2","kind":"definition","title":"VLAREM II art. 1.3.1.1, § 1, first subparagraph, 1° and 2° (version from 1 April 2019): for sampling, measurements, tests and analyses referred to in the general and sectoral environmental conditions and in special permit conditions, a water laboratory means a laboratory in the discipline water recognised under VLAREL for those operations for the subdomain waste water, surface water, groundwater or drinking water, and an air laboratory means a laboratory in the discipline air recognised under VLAREL for those operations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ed6edf26a1bee103b19837","versionStart":"2019-04-01","quote":"§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ed6edf26a1bee103b19837","versionStart":"2019-04-01","quote":"1° een laboratorium in de discipline water: een laboratorium in de discipline water, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, voor het deeldomein afval-, oppervlakte-, grond- of drinkwater;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ed6edf26a1bee103b19837","versionStart":"2019-04-01","quote":"2° een laboratorium in de discipline lucht: een laboratorium in de discipline lucht, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"}],"actor":{"text":"Applies to the sampling, measurements, tests and analyses referred to in VLAREM II's general and sectoral environmental conditions and in special permit conditions of certain installations.","evidenceIds":["e1"]},"action":{"text":"Defines a laboratory in the discipline water (recognised under VLAREL for those operations, for the subdomain waste water, surface water, groundwater or drinking water) and a laboratory in the discipline air (recognised under VLAREL for those operations).","evidenceIds":["e2","e3"]},"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-c9826de5-f288-4254-b297-c9a715f62071 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the definitions of § 1, 1° and 2°; the prohibition of the second subparagraph, the § 3 definition and the VLAREL art. 103 transitional mapping are held in lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-87343708-74d4-4070-8fd9-706591956b0e and lk-e3c8e4c3-1536-46e1-974e-659fd9499265. § 1, 3° and 4° (experts in soil corrosion and in containers for gases or dangerous substances), § 2 (noise, lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2) and § 4 are not restated here.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 1.3.1.1: passages p-8e35dbc8edb9d8823f992a70 and p-e7e5c37e66e1a150d24f946c) list art. 1.3.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","VLAREL art. 60, which in 2011 replaced VLAREM II art. 1.3.1.1 with different wording, is superseded by the wording from 1 April 2019 quoted here. Flie may record the name, recognition number and report a company enters, but must not mark a laboratory as recognised or suitable on that basis.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9826de5-f288-4254-b297-c9a715f62071","evidenceIds":["e2","e3"],"note":"Atomic successor for the § 1 definitions of water and air laboratory."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 1.3.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-87343708-74d4-4070-8fd9-706591956b0e

- inputSha256: `59a6192232c5feefab213c55335080a11b5f29ea3bdaa03e4fc007cf5138e02a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (context), flemish-vlarem-ii-1995/p-6801b64f63f57aeeec3b6f4c (cited), flemish-vlarem-ii-1995/p-3f78e4e5daf5e90c13987527 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context), flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87343708-74d4-4070-8fd9-706591956b0e","kind":"definition","title":"VLAREM II art. 1.3.1.1, § 3 (version from 1 April 2019): for sampling, measurements, tests and analyses referred to in the general and sectoral environmental conditions and special permit conditions, an environmental expert in the discipline waste or soil means a VLAREL-recognised laboratory in the discipline waste and other materials (for waste), a VLAREL-recognised laboratory in the discipline soil, subdomain soil remediation (for soil and soil materials), or a VLAREL-recognised soil remediation expert (for results of soil sampling under the Soil Decree and VLAREBO)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6801b64f63f57aeeec3b6f4c","versionStart":"2019-04-01","quote":"§ 3. Om monsters te nemen en metingen, beproevingen en analyses uit te voeren als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder een milieudeskundige in de discipline afval of bodem :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6801b64f63f57aeeec3b6f4c","versionStart":"2019-04-01","quote":"1° een laboratorium in de discipline afvalstoffen en andere materialen dat erkend is voor de uitvoering van bemonsteringen, metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor afvalstoffen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6801b64f63f57aeeec3b6f4c","versionStart":"2019-04-01","quote":"2° een laboratorium in de discipline bodem, deeldomein bodemsanering, dat erkend is voor de uitvoering van metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor bodem en bodemmaterialen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6801b64f63f57aeeec3b6f4c","versionStart":"2019-04-01","quote":"3° een bodemsaneringsdeskundige die erkend is met toepassing van het VLAREL van 19 november 2010, voor de resultaten in het kader van de uitvoering van bemonsteringen op bodem ter uitvoering van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"}],"actor":{"text":"Applies where VLAREM II's general and sectoral environmental conditions or special permit conditions require sampling, measurements, tests or analyses by an environmental expert in the discipline waste or soil.","evidenceIds":["e1"]},"action":{"text":"Defines the environmental expert in the discipline waste or soil as, depending on the matter: a laboratory in the discipline waste and other materials recognised under VLAREL, for waste; a laboratory in the discipline soil, subdomain soil remediation, recognised under VLAREL, for soil and soil materials; or a soil remediation expert recognised under VLAREL, for results of soil sampling carried out under the Soil Decree and VLAREBO.","evidenceIds":["e2","e3","e4"]},"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-c9826de5-f288-4254-b297-c9a715f62071 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the § 3 definition; § 3 sets no prohibition of its own. The § 1 definitions and prohibition are held in lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2 and lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 1.3.1.1: passages p-8e35dbc8edb9d8823f992a70 and p-e7e5c37e66e1a150d24f946c) list art. 1.3.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","The soil laboratory meant here is of the subdomain soil remediation (bodemsanering); the VLAREL art. 103, § 7 transitional mapping concerns the subdomain soil protection (bodembescherming), which is a different subdomain (lk-e3c8e4c3-1536-46e1-974e-659fd9499265). The VLAREL recognition rules themselves were not read for this record.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9826de5-f288-4254-b297-c9a715f62071","evidenceIds":["e1","e2"],"note":"Atomic successor for the § 3 definition of environmental expert in the discipline waste or soil."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 1.3.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context by lk-5911cf88-dcb7-4f65-847b-939adb14c723)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (cited by lk-5911cf88-dcb7-4f65-847b-939adb14c723)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (cited by lk-5911cf88-dcb7-4f65-847b-939adb14c723)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### flemish-vlarel-2010 p-11c21afcd42298f0121a4475 (cited by lk-5911cf88-dcb7-4f65-847b-939adb14c723)

```text
2) het type koelmiddel;
3) indien bij de koeleenheid gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden: de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de koeleenheid uitgevoerd heeft;
b) als gefluoreerde broeikasgassen werden bijgevuld of afgetapt:
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 uitgevoerd worden:
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de koelinstallatie, uitgedrukt in metrische eenheid, en eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling:
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
9° houdt de registraties als vermeld in punt 8° ten minste vijf jaar bij.
```

### flemish-vlarel-2010 p-e6ae504d7bd697e413952ea6 (context by lk-5911cf88-dcb7-4f65-847b-939adb14c723)

```text
ART. 43/3. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-b836f64f4ab9dda3c95104f4 (context by lk-28e325e8-cafb-4e95-b49d-65342ba0d1e1, lk-5b851df6-f271-4151-9f1b-afcb4aca9c53)

```text
ART. 48. (vanaf 2021-07-10)
Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
In de volgende gevallen is het laboratorium vrijgesteld van de gebruikseis, vermeld in het eerste lid, op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend is voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend is voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend is voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend is voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-9721f385ca54db1d26de835a (cited by lk-28e325e8-cafb-4e95-b49d-65342ba0d1e1, lk-5b851df6-f271-4151-9f1b-afcb4aca9c53)

```text
ART. 49. (vanaf 2021-07-10)
Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. Het erkenningslogo kan door de minister vastgesteld worden in de compendia, vermeld in artikel 45, § 1. De verslagen en andere documenten worden gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-aa235cd6f480df350cf8e847 (context by lk-28e325e8-cafb-4e95-b49d-65342ba0d1e1, lk-5b851df6-f271-4151-9f1b-afcb4aca9c53)

```text
ART. 53/1. (vanaf 2021-07-10)
```

### flemish-vlarel-2010 p-b0742bf4b13ffe39e5225459 (cited by lk-fdc46a93-3bcf-418c-a595-e948a00606d7)

```text
ART. 50. (vanaf 2016-09-05)
```

### flemish-vlarel-2010 p-1af57f3051fc717d3181d90c (cited by lk-fdc46a93-3bcf-418c-a595-e948a00606d7)

```text
§ 1. Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn. Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-82bf3045af04f4191d993bec (context by lk-fdc46a93-3bcf-418c-a595-e948a00606d7)

```text
§ 2. Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :
1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;
2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het analyseverslag dat wordt opgesteld door het erkende laboratorium, waaraan de desbetreffende parameters zijn uitbesteed, de gebruikte methoden en de gedetailleerde verwijzing naar het monster. Dat analyseverslag wordt gevoegd bij het analyseverslag van de parameters die niet zijn uitbesteed.
```

### flemish-vlarel-2010 p-24139afa5fda34afe0bffdc9 (context by lk-fdc46a93-3bcf-418c-a595-e948a00606d7)

```text
§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-117649a370696673d14a956e (cited by lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c)

```text
ART. 53/5. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-8f805f109db337597ee7e2d9 (cited by lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c)

```text
§ 1. De erkende bodemsaneringsdeskundige garandeert een kwaliteitsvolle uitvoering van de werkzaamheden, die ook de objectieve en onafhankelijke uitvoering van de dienstverlening omvat.
De bodemsaneringsdeskundige kan geen gebruik maken van zijn erkenning als de objectieve en onafhankelijke uitvoering van de dienstverlening ten aanzien van de opdrachtgever of de uitvoerder van de bodemsaneringswerken of de uitvoerder van de andere maatregelen, vermeld in titel II, hoofdstuk VI, van titel III van het Bodemdecreet niet kan worden gewaarborgd. De beoordeling of de objectieve en onafhankelijke uitvoering van een dienstverlening kan worden gewaarborgd, gebeurt door de bodemsaneringsdeskundige volgens de werkwijze, opgenomen in de standaardprocedures, vermeld in titel III, hoofdstuk IV tot en met VI, XII en XIII, van het Bodemdecreet.
De voormelde standaardprocedures bevatten een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de erkende bodemsaneringsdeskundige zich conform het tweede lid in een situatie van onverenigbaarheid bevindt.".
```

### flemish-vlarel-2010 p-08a14c0f60dad647761fb78b (cited by lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c)

```text
§ 2. In afwijking van paragraaf 1, tweede lid, kan de bodemsaneringsdeskundige toch gebruik maken van zijn erkenning als hij in het kader van de betrokken dienstverlening toepassing maakt van de beheersmaatregelen, opgenomen in de standaardprocedures, vermeld in paragraaf 1, tweede lid.
BIJLAGE 17. (vanaf 2025-01-23)
Programma van de aanvullende vorming voor bodemsaneringsdeskundigen
1° Het programma van de aanvullende vorming beantwoordt ten minste aan de volgende voorwaarden:
a) het programma is zo opgevat dat het de kandidaat in staat stelt de nodige kennis en bekwaamheid te verwerven met betrekking tot de taken van de bodemsaneringsdeskundige, vermeld in artikel 6, 6°;
b) het programma wordt opgesplitst in de volgende twee modules:
PROGRAMMA-INHOUD
Module 1. Relevante milieuwetgeving in verband met bodem, de standaardprocedure 'oriënterend bodemonderzoek', de standaardprocedures en codes van goede praktijk inzake het grondverzet, en het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en Bodemdecreet, afgekort CMA
1.1. Relevante milieuwetgeving in verband met bodem
Kennis van de volgende wetgeving: 1° het Bodemdecreet en het VLAREBO; 2° de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid; 3° de bepalingen over verminderde milieuheffing van de afvalstoffenreglementering; 4° de bepalingen van het VLAREL met betrekking tot de erkenning als bodemsaneringsdeskundige.
1.2. Standaardprocedure 'oriënterend bodemonderzoek'
Inhoudelijk vertrouwd raken met de standaardprocedure 'oriënterend bodemonderzoek'. Een oriënterend bodemonderzoek correct kunnen uitvoeren en erover rapporteren.
1.3. Standaardprocedures en codes van goede praktijk inzake het grondverzet
Kennis van de wettelijke bepalingen inzake de grondverzetsregeling. Het inhoudelijk vertrouwd raken met de bestaande standaardprocedures en codes van goede praktijk zodat de verschillende studies en verslagen correct kunnen worden uitgevoerd en gerapporteerd: 1° standaardprocedure 'studie van de ontvangende grond'; 2° standaardprocedure 'opmaak van een technisch verslag'.
1.4. Het CMA wat betreft de monsterneming in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan
Module 2. Overige standaardprocedures en codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan
2.1. De overige standaardprocedures
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd: 1° de standaardprocedure 'beschrijvend bodemonderzoek'; 2° de standaardprocedure 'oriënterend en beschrijvend bodemonderzoek'; 3° de standaardprocedure 'bodemsaneringsproject'; 4° de standaardprocedure 'beperkt bodemsaneringsproject'; 5° de standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg'; 6° de standaardprocedure ‘gasolietankgerelateerd bodemonderzoek’; 7° de standaardprocedure, vermeld in artikel 82octies van het Bodemdecreet.
2.2. De overige codes van goede praktijk
Inhoudelijk vertrouwd raken met de belangrijkste elementen van de verschillende door de OVAM opgestelde en gepubliceerde codes van goede praktijk.
```

### flemish-vlarel-2010 p-f3b2558ca9c7cc571dcb8111 (context by lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c)

```text
c) het programma omvat ten minste 30 uur voor module 1 en 30 uur voor module 2.
Beide modules van de aanvullende vorming kunnen afzonderlijk worden gevolgd;
2° Beide modules van de aanvullende vorming worden afgesloten met een examen.
Een persoon die slaagt voor het examen, krijgt een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen voor de overeenstemmende module. In afwijking daarvan krijgen de personen, vermeld in artikel 103/2 en 103/3, na het volgen van de aanvullende vorming voor bodemsaneringsdeskundigen een getuigschrift van de aanvullende vorming voor de gevolgde module.
Een persoon die het onderricht van module 1 van de aanvullende vorming voor bodemsaneringsdeskundigen heeft gevolgd, kan deelnemen aan het examen voor module 1.
Een persoon die het onderricht van module 2 van de aanvullende vorming voor bodemsaneringsdeskundigen heeft gevolgd, kan deelnemen aan het examen voor module 2 als hij in het bezit is van een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen, module 1.
3° In afwijking van punt 2° worden de personen, vermeld in artikel 53/4, § 3, artikel 103/2 en 103/3, door de erkende opleidingscentra toegelaten om deel te nemen aan het examen van de overeenstemmende module zonder dat ze voorafgaandelijk het onderricht van de modules hebben gevolgd.
BIJLAGE 26 (vanaf 2025-03-02)
Bijlage 26. Permanente vorming van MER-deskundigen, MER-coördinatoren en VR-deskundigen
Hoofdstuk 1. Algemeen
```

### flemish-vlarel-2010 p-8df62ed7174100cace2313f2 (context by lk-e5dc56f7-d01d-4f98-a91d-e97e0df6614c)

```text
§ 2. De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer.
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-6e64fd9e-4903-484f-84f9-84586c33aea3, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-6e64fd9e-4903-484f-84f9-84586c33aea3, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-6e64fd9e-4903-484f-84f9-84586c33aea3, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-febca227-46b8-43a5-87a1-dba3bbaf7428, lk-d1de7dd0-70e4-484d-b139-2f293d301d85, lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (cited by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-6e64fd9e-4903-484f-84f9-84586c33aea3, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-febca227-46b8-43a5-87a1-dba3bbaf7428, lk-d1de7dd0-70e4-484d-b139-2f293d301d85, lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-06cb8a8db25aa51358e0f49c (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART. 25/3. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :
1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :
a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;
b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-97f81b3139c4262e6cef0788 (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 25/4. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;
2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;
4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden.
```

### flemish-vlarel-2010 p-44a5a9eaff3948a206206839 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 25/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) :
1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;
2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°.
```

### flemish-vlarel-2010 p-1a79116e49d42d1353fa1460 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
8° ...;
9° ...;
10° het type van certificaat en de afgiftedatum van het certificaat;
11° in geval van een technicus als vermeld in artikel 6, 2°, e) tot en met i): het certificaatnummer.
BIJLAGE 19 (vanaf 2022-11-26)
Identificatiegegevens als vermeld in artikel 27, § 2, 1°, a), artikel 32, artikel 56/1, § 1 en artikel 58/3, § 1
1° in geval van een natuurlijke persoon :
a) de voor- en achternaam;
b) ...;
c) het rijksregisternummer of het BIS-nummer als men niet over een rijksregisternummer beschikt;
d) in voorkomend geval, de naam, de rechtsvorm, het ondernemingsnummer of het btw-nummer als men niet over een ondernemingsnummer beschikt en het adres van de werkgever;
e) de contactgegevens van de aanvrager;
f) als de erkenningsaanvraag uitgaat van een natuurlijke persoon die een zelfstandig beroep uitoefent : het ondernemingsnummer;
2° in geval van een rechtspersoon :
a) de naam;
b) de rechtsvorm van de rechtspersoon die de aanvraag indient of namens wie ze wordt ingediend;
c) het adres van de maatschappelijke zetel;
d) het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt en in voorkomend geval het adres van de exploitatiezetel en het vestigingseenheidsnummer;
e) de identificatiegegevens van de personeelsleden en de erkenningen of beroepskwalificaties die ze bezitten;
f) de identificatiegegevens van de bestuurders.
```

### flemish-vlarel-2010 p-34f6a752ec9a67d05d67054f (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
BIJLAGE 22 (vanaf 2022-11-26)
Lijst met minimumgegevens voor het overzicht van de koeltechnische bedrijven die met gunstig gevolg gekeurd zijn als vermeld in artikel 53/9, 4°
1° de naam van het bedrijf;
2° de rechtsvorm van het bedrijf;
3° het adres van de maatschappelijke zetel;
4° het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt;
5° het telefoonnummer van het bedrijf;
6° het e-mailadres van het bedrijf;
7° de voor- en achternaam van de directeur van het bedrijf;
8° de voor- en achternaam en het certificaatnummer van de koeltechnici;
9° het erkenningsnummer dat toegekend wordt aan het bedrijf en de aanvangsdatum van de erkenning.
```

### flemish-vlarel-2010 p-fbce84dc3d40635021318e01 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 13/3. (vanaf 2023-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de deskundige overstromingsattest, vermeld in artikel 6, 1°, h):
1° een natuurlijke persoon zijn;
2° minstens een jaar erkend zijn als keurder en minstens honderd keuringen uitgevoerd hebben ter uitvoering van artikel 12/1 van het besluit van de Vlaamse Regering van 8 april 2011 houdende bepalingen van rechten en plichten van de exploitanten van een openbaar waterdistributienetwerk en hun klanten met betrekking tot de levering van water bestemd voor menselijke consumptie, de uitvoering van de saneringsverplichting voor de niet-aangesloten binneninstallatie en installaties voor tweedecircuitwater in onroerende goederen die niet aangesloten zijn of worden op het openbaar waterdistributienetwerk, en het algemeen waterverkoopreglement;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 25, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-ae1f52b55da279a3a17f2396 (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85, lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 1. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, kan de erkenning geheel of gedeeltelijk schorsen of opheffen in een of meer van de volgende gevallen :
1° er is niet meer voldaan aan een of meer van de algemene of bijzondere erkenningsvoorwaarden;
2° een of meer van de algemene of bijzondere gebruikseisen van de erkenning wordt geschonden;
3° bij een controle worden foutieve resultaten vastgesteld bij de monsternemingen, metingen, beproevingen of analyses.
4° geen enkele werknemer die geslaagd is voor de ringtest met betrekking tot het pakket voor een erkend laboratorium als vermeld in artikel 6, 5°, c), of voor de technische proef, vermeld in bijlage 10, hoofdstuk 2, 8°, die bij dit besluit is gevoegd, werkt nog bij het erkende laboratorium;
5° ...
```

### flemish-vlarel-2010 p-80e0b26354211fc3aac84364 (cited by lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 2. De bevoegde afdeling brengt de erkende persoon met een aangetekende brief op de hoogte van het voornemen om de erkenning volledig of gedeeltelijk te schorsen of op te heffen, met vermelding van de redenen, en nodigt hem tegelijkertijd uit zijn verweermiddelen in te dienen en aanwezig te zijn op een hoorzitting.
```

### flemish-vlarel-2010 p-53bfc4f6df7696101519460c (cited by lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 3. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, neemt een beslissing over de volledige of gedeeltelijke schorsing of opheffing van de erkenning, rekening houdend met de eventueel vervulde formaliteiten en meegedeelde verweermiddelen.
```

### flemish-vlarel-2010 p-372c0053abd539cade670461 (cited by lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 4. Als de erkenning volledig of gedeeltelijk wordt geschorst of opgeheven, betekent de bevoegde afdeling de beslissing met een aangetekende brief aan de persoon in kwestie.
```

### flemish-vlarel-2010 p-3e03ca736addc830c6cb9b60 (cited by lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 5. Als de procedure tot volledige of gedeeltelijke schorsing of opheffing van de erkenning wordt stopgezet, wordt de erkende persoon daarvan op de hoogte gebracht.
```

### flemish-vlarel-2010 p-929aa433a5e0418aa5ada22d (cited by lk-350fb01c-bd2e-4094-9bf9-ddac02c57636, lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 6. Bij een schorsing of opheffing van de erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), of technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), wordt ook het certificaat van bekwaamheid, uitgereikt door een opleidingscentrum als vermeld in artikel 6, 4°, h) tot en met k), van rechtswege geschorst, respectievelijk opgeheven.
Bij een schorsing of opheffing van de erkenning als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), of bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), wordt ook het certificaat, uitgereikt door een keuringsinstelling als vermeld in artikel 6, 8°, of de leidinggevende ambtenaar van het agentschap of het departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, van rechtswege geschorst, respectievelijk opgeheven.
BIJLAGE 14. (vanaf 2022-11-26)
1° de naam, het adres, het telefoonnummer en het e-mailadres van het opleidingscentrum;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan het opleidingscentrum;
3° het logo van het opleidingscentrum;
4° de voor- en achternaam en de geboortedatum van de geslaagde persoon;
5° de voor- en achternaam en de handtekening van de voorzitter van de examenjury;
6° de afgiftedatum;
7° ...;
8° in geval van een koeltechnicus als vermeld in artikel 6, 2°, e) : het certificaatnummer, de categorie van certificaat en de activiteiten die de certificaathouder op grond daarvan mag uitvoeren;
9° in geval van een technicus als vermeld in artikel 6, 2°, f) tot en met i): het certificaatnummer en de activiteiten die de certificaathouder mag verrichten.
BIJLAGE 15. (vanaf 2022-11-26)
1° de datum van het afgelegde examen;
2° een lijst van de aanwezige examenjuryleden, met vermelding van de voorzitter van de examenjury;
3° een aanwezigheidslijst van alle kandidaten, met hun handtekeningen;
4° voor elke kandidaat, de vermelding van de behaalde percentages per onderdeel van het examen en, in voorkomend geval, het totaalpercentage;
5° de voor- en achternaam en het rijksregisternummer of het BIS-nummer als men niet over een rijksregisternummer beschikt;
6° ...;
7° in voorkomend geval, onregelmatigheden of bijzonderheden over het examen;
```

### flemish-vlarel-2010 p-374cb3122c23187ce7b96d3d (cited by lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
ART. 33. (vanaf 2011-01-01)
```

### flemish-vlarel-2010 p-fb4a33de1209b7572b17229a (cited by lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 1. Het gebruik van de erkenning, met inbegrip van de erkenning van rechtswege, is onderworpen aan de naleving van de algemene en bijzondere gebruikseisen.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-33593e8815ac7ffd822c2fdf (context by lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea)

```text
ART. 26. (vanaf 2011-01-01)
Dit hoofdstuk is niet van toepassing op erkenningen van rechtswege.
```

### flemish-vlarel-2010 p-3caf20b1616d3c6ce8fc069b (cited by lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88)

```text
ART. 58/1. (vanaf 2024-07-01)
```

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (cited by lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (context by lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-642778fa3541c677c557c503 (context by lk-0072f1ca-a56a-49c7-a17d-b0a4f136dc88)

```text
ART. 43/2. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-eec6b26d15613f505dd4f0a5 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
ART. 58/2. (vanaf 2024-07-01)
Om aangewezen te worden als keuringsinstelling, moet een instelling aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn;
2° een of meer keurders aanwijzen die aan de volgende voorwaarden voldoen :
a) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1 : een erkenning als technicus vloeibare brandstof, of gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 1°,of 2°, bezitten en beschikken over minstens drie jaar praktijkervaring in de verwarmingssector;
b) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2 : een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°, bezitten;
c) in geval van een keuringsinstelling als vermeld in artikel 58/1, §3: een erkenning als stookolietechnicus als vermeld in artikel 32, §2, eerste lid, 4°, of een erkenning als milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), bezitten;
d) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4 : een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I bezitten en beschikken over minstens drie jaar praktijkervaring in de koelsector;
3° in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1, voor de activiteiten, vermeld in artikel 58/1, § 1, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2, voor de activiteiten, vermeld in artikel 58/1, § 2, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, §3, voor de activiteiten, vermeld in artikel 58/1, §3, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4, voor de activiteiten, vermeld in artikel 58/1, § 4, geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020, hetzij een bewijs leveren dat een aanvraag om die accreditatie te verkrijgen, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
de bevoegde afdeling wijst een keuringsinstelling aan voor een periode van maximaal vier jaar.
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof, waarbij het totale aantal te besteden lesuren als richtwaarde geldt.
Het programma omvat minstens de volgende leerstof :
1° de kenmerken van de stookoliën;
2° toegepaste elektriciteit voor verwarmingstechnieken;
3° de technologie en de uitrusting van stookketels;
4° de verschillende types van oliebranders;
5° de onderdelen van een oliebrander;
```

### flemish-vlarel-2010 p-1921b3b3cb2c3beb7a945231 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
6° de compatibiliteit stookketel-brander;
7° de regelings- en de veiligheidsapparatuur;
8° de afstelling van de oliebrander;
9° de reparatie en het ontstoren van stookketels, branders;
10° het reinigen van stookketels en branders;
11° de verbranding van stookolie;
12° de warmtetransmissie;
13° de verbrandingscontrole;
14° de schoorsteen;
15° het nazicht en het vegen van de schoorsteen;
16° de inrichting en de verluchting van het stooklokaal;
17° de werking, het gebruik, de controle en het onderhoud van de meetapparatuur, vereist voor het uitvoeren van de controleproeven met betrekking tot de goede werking;
18° de rol van de erkende technicus vloeibare brandstof;
19° het invullen van het reinigingsattest en het verbrandingsattest;
20° het opmaken/invullen van een keuringsrapport;
21° de reglementering over het opslaan van de brandstof;
22° elementen van rationeel energiegebruik en energiebesparing bij verwarming met vloeibare brandstof;
23° milieuaspecten, verbonden aan verwarming met vloeibare brandstof;
24° ...;
25° de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest.
```

### flemish-vlarel-2010 p-62024b489daedb4a09c78691 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
Art. (vanaf 2024-07-01)
De technische opleiding gasvormige brandstof, module GI, omvat 96 uur met betrekking tot gastoestellen aangesloten als type B of type C, waarbij het totale aantal te besteden lesuren en, in voorkomend geval, het aantal te besteden lesuren per programmaonderdeel als richtwaarden gelden. Het programma bestaat uit de volgende onderdelen (niet limitatief) :
1° inleiding - doelstelling;
2° eenheden, grootheden en symbolen (4 uur) :
a) druk, temperatuur, dichtheid, debiet;
b) k.o.w., k.b.w., verbrandingswaarde;
c) wobbe-index;
d) dauwpunt, kookpunt;
e) dampspanning;
3° reglementering (5 uur) :
a) Europese normen;
b) Belgische normen (NBN D51-003, NBN B61-001 en PR NBN B61-002);
c) rol van de erkende technicus gasvormige brandstof niveau GI;
d) veiligheidsvoorschriften;
4° technologie (34 uur) :
a) kennis van de gassoorten;
b) de verbranding van gas - verbrandingsproducten - milieubelastende rookgassen;
c) het verbrandingsrendement;
d) bouw en werking van atmosferische gastoestellen;
e) bouw en werking van gasunits;
```

### flemish-vlarel-2010 p-b814c505a155fb26bf559d29 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
f) branderautomaten;
g) gas- en luchtdrukmetingen;
h) verhoudingsregelaar gas/lucht;
5° inrichting van de stookplaats : 8 uur :
a) verluchting van de stookplaats;
b) afvoer van de rookgassen;
c) de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest;
6° toestelleer (6 uur) :
a) toegestane materialen;
b) toegestane gassen;
c) dichtheid van een gastoestel;
d) aflezen van het gasdebiet;
e) meten van de gasdruk;
7° regelingen (4 uur) :
a) thermostaten;
b) ketelapparatuur;
c) thermische terugslagbeveiliging;
d) atmosferische beveiliging;
e) ionisatiebeveiliging;
f) pressostaten;
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarem-ii-1995 p-9560cc6c4357d024c490cfce (cited by lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
ART. 1.3.1.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-37ed6edf26a1bee103b19837 (cited by lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :
1° een laboratorium in de discipline water: een laboratorium in de discipline water, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, voor het deeldomein afval-, oppervlakte-, grond- of drinkwater;
2° een laboratorium in de discipline lucht: een laboratorium in de discipline lucht, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
3° een milieudeskundige in de discipline bodemcorrosie: een milieudeskundige in de discipline bodemcorrosie, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
4° een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen: een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Niemand mag die monsternemingen, metingen, beproevingen en analyses uitvoeren zonder daarvoor in het bezit te zijn van een erkenning, in voorkomend geval als vermeld in :
1° in bijlage 3, 1°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline water;
2° in bijlage 3, 2°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline lucht;
3° in bijlage 4, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-fa8179b1028bdebef5ca8ad2 (context by lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
§ 2. Voor het uitvoeren van akoestische onderzoeken en het opstellen en het begeleiden van saneringsplannen als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
```

### flemish-vlarem-ii-1995 p-fbde868f384bd1aa340a49c3 (context by lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
* opgelost koper | 2,0 | mg/l
* totaal koper | 3,0 | mg/l
cadmium: Zn win., Pb raff., Cd prod.
totaal cadmium | 0,60 | mg/l
totaal cadmium daggemiddelde | 0,40 | mg/l
totaal cadmium maandgemiddelde | 0,20 | mg/l
kwik: RECUP., WINNING, RAFFINAGE KWIK
totaal kwik | 0,15 | mg/l
totaal kwik daggemiddelde | 0,10 | mg/l
totaal kwik maandgemiddelde | 0,05 | mg/l
som opgeloste metalen Ni + Cr + Cd + As + Cu + Hg + Pb | 8,0 | mg/l
```

### flemish-vlarem-ii-1995 p-6801b64f63f57aeeec3b6f4c (cited by lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
§ 3. Om monsters te nemen en metingen, beproevingen en analyses uit te voeren als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder een milieudeskundige in de discipline afval of bodem :
1° een laboratorium in de discipline afvalstoffen en andere materialen dat erkend is voor de uitvoering van bemonsteringen, metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor afvalstoffen;
2° een laboratorium in de discipline bodem, deeldomein bodemsanering, dat erkend is voor de uitvoering van metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor bodem en bodemmaterialen;
3° een bodemsaneringsdeskundige die erkend is met toepassing van het VLAREL van 19 november 2010, voor de resultaten in het kader van de uitvoering van bemonsteringen op bodem ter uitvoering van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-3f78e4e5daf5e90c13987527 (context by lk-87343708-74d4-4070-8fd9-706591956b0e)

```text
§ 4. In dit besluit wordt verstaan onder :
1° milieudeskundige in de discipline elektrische installaties : een erkend orgaan als vermeld in artikel 275 van het Algemeen Reglement op de Elektrische Installaties (AREI);
2° milieudeskundige in de discipline recipiënten voor samengeperst, vloeibaar gemaakt, of opgelost gas : een erkende externe dienst voor technische controles op de werkplaats als vermeld in het koninklijk besluit van 29 april 1999 betreffende de erkenning van externe diensten voor technische controles op de werkplaats, voor het domein controles van gasrecipiënten;
3° milieudeskundige in de discipline toestellen onder druk : een erkende aangemelde instantie of keuringsdienst van gebruikers als vermeld in hoofdstuk VIII van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, voor de toepassing van de procedures, vermeld in de Europese richtlijn 97/23/EG inzake de onderlinge aanpassing van de wetgevingen der lidstaten betreffende drukapparatuur ofwel een erkende aangemelde instantie als vermeld in artikel 12 van het koninklijk besluit van 11 juni 1990 betreffende het op de markt brengen van drukvaten van eenvoudige vorm, voor de toepassing van de procedures, vermeld in de Europese richtlijn 2009/105/EG inzake drukvaten van eenvoudige vorm..
```

