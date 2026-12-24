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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49

- inputSha256: `025a8e90aed15b78c466ea535aa5a7908a2007393f8dbd0aba3ca434fcfa066e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-94235bf4282dcf0d15e378cb (context), wellbeing-at-work-code-2017/p-b93863a4c6610e11b24b0bfb (cited), wellbeing-at-work-code-2017/p-e53b2216b60bd7b29b66a89a (context), wellbeing-at-work-code-2017/p-bd4276514c0e53ab906bef52 (cited), wellbeing-at-work-code-2017/p-9280169f87544978bea6bd0a (cited), wellbeing-at-work-code-2017/p-93b29b1ac408c019e32cf90d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), labour-act-1971/p-18982cf9c145b3edc33bfa04 (cited), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49","kind":"obligation","title":"Where a risk is found for a pregnant or breastfeeding worker, the employer takes one of the measures of Labour Act art. 42 § 1 suited to her case, in the order of that article (adapt conditions or hours, otherwise other permitted work, otherwise suspension), immediately where the risk analysis shows exposure to the agents or conditions of annex X.5-2 section A (pregnancy) or B (breastfeeding); the worker is placed under health surveillance, a request, on a medical certificate, to do no night work leads to an immediate examination, and the assessment form justifies suspension or exemption from work (Codex arts. X.5-7, X.5-9 and X.5-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"n van die maatregelen moet onmiddellijk worden toegepast indien :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9280169f87544978bea6bd0a","quote":"vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"van de werkneemster of haar kind in gevaar brengt"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b93863a4c6610e11b24b0bfb","quote":"<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"De werkneemster die met toepassing van artikel 43,"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"a) gedurende andere periodes tijdens de zwangerschap;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de be"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van acht weken v"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"overplaatsing naar werk overdag;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week"}],"actor":{"text":"Employer of a pregnant or breastfeeding worker; the occupational physician.","evidenceIds":["e1","e6"]},"action":{"text":"Take one of the measures of art. 42 § 1 of the Labour Act adapted to the worker, considering the risk analysis, in the order the article sets (see the first condition); put a worker to whom arts. 42 to 43bis apply under health surveillance; a worker who asks not to do night work on presentation of a medical certificate (Labour Act art. 43 § 1, first paragraph, 2°: in other periods of the pregnancy than the last eight weeks before the expected birth, or for at most four weeks right after maternity leave) is examined without delay and the physician states on the assessment form her (un)fitness for night or day work or sick leave; the assessment form is the justification for suspending the contract or exempting her from work.","evidenceIds":["e1","e5","e6","e7","e8","e13","e14","e15","e16","e17"]},"conditions":[{"text":"The employer has no free choice among the measures of Labour Act art. 42 § 1: first a temporary adaptation of the working conditions or of the risk-related working hours; other work permitted in her condition only if that adaptation is technically or objectively not possible or cannot reasonably be required for good reasons; suspension of the contract only if a transfer to other work is likewise not possible or cannot reasonably be required.","evidenceIds":["e19","e20","e21"]},{"text":"A measure must be applied immediately when the risk analysis shows exposure to agents or working conditions of annex X.5-2 section A (pregnant worker) or section B (breastfeeding worker) that endanger the well-being of the worker or her child.","evidenceIds":["e2","e3","e4","e9"]},{"text":"The immediate examination of art. X.5-9, second paragraph, concerns only the request on a medical certificate. During the eight weeks before the expected date of birth the worker cannot be obliged to do night work, and the Labour Act asks no certificate for that period (art. 43 § 1, first paragraph, 1°).","evidenceIds":["e13","e18","e17","e14"]},{"text":"Where the worker may not be obliged to do night work (art. 43 § 1), the employer transfers her to day work; only if that is technically or objectively not possible or cannot reasonably be required for good reasons is the contract suspended, and from the seventh week before the expected date of birth she is given the leave of art. 39, first paragraph, instead of a suspension.","evidenceIds":["e22","e23","e24"]}],"timing":[{"text":"Immediately in the annex X.5-2 cases; the examination after a certificate-based night-work request without delay.","evidenceIds":["e2","e6","e13","e14"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-b93863a4c6610e11b24b0bfb, p-bd4276514c0e53ab906bef52, p-9280169f87544978bea6bd0a.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Labour Act arts. 41 to 43bis were read in the archived Justel consolidation (labour-act-1971); art. 43 § 1 prints 'maximum vier werken' where weeks ('weken') are meant. Annex X.5-2 (which lists, among others, agents common on construction sites) was not read. The assessment form is the justification for suspension or exemption; Flie should store at most a reference and dates, not medical content.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","The further rules of Labour Act art. 42 (measures proposed by the occupational physician, a danger the worker invokes herself) are in lk-af0174e9-e412-49cc-bb8d-41705be70fb7."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.5-7, Art. X.5-9, Art. X.5-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3

- inputSha256: `6fe77938a2f67373b08b6479de11f195a7bc1cd7fb2f36fbc7c80b8d625bf3f7`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-6ed197da2adc8ccb9e20bcd7 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (cited), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), wage-protection-act-1965/p-fa4067b01e59c94cc7e9b746 (cited), wage-protection-act-1965/p-888f8acfb006f03cc2aff938 (cited), wage-protection-act-1965/p-703d214a04f4b17b473f04c5 (cited), wage-protection-act-1965/p-1251dd991f9396df77d8b6ff (context), wage-protection-act-1965/p-e754293551c4721f3e247df9 (context), wage-protection-act-1965/p-b09b01a7dbd107609bf7238d (cited), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-ea6425a92b9d4a2cb480f259 (context), economic-law-code-2013/p-d05ad117aced2a9a4cbf50f9 (cited), economic-law-code-2013/p-fe15cea126f232f9e1b5f95e (cited), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), economic-law-code-2013/p-58e4bcff87d3125e364f9e8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3","kind":"deadline","title":"Wage Protection Act arts. 27 to 30: wage assignment needs a separate deed; the employer as ceded debtor withholds nothing after the worker's opposition within 10 days and informs the assignee within 5 days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen tien dagen na de verzending van de in artikel 28,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Op straffe van nietigheid geschieden alle in de artikelen 28,"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bij aangetekende zending, bij deurwaardersexploot"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-703d214a04f4b17b473f04c5","quote":"In geval van verzet roept de overnemer de overdrager bij aangetekende brief"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d05ad117aced2a9a4cbf50f9","quote":"Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-fe15cea126f232f9e1b5f95e","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>"},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot of door middel van een procedure waarbij een informaticatechniek gebruikt wordt"},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Er moet een voorafgaand akkoord tussen de afzender en de ontvanger van de kennisgevingen bestaan opdat een informaticatechniek kan gebruikt worden."},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"De \"procedure waarbij een informaticatechniek wordt gebruikt\" kan pas in werking treden wanneer:"},{"id":"e24","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"in werking is getreden, wat andere overheidsinstellingen of ondernemingen uit de private sector betreft die als gecedeerde schuldenaars optreden."}],"actor":{"text":"The employer as ceded debtor (gecedeerde schuldenaar) of an assigned wage.","evidenceIds":["e5","e6"]},"action":{"text":"Executes a wage assignment only after the assignee's notices; if the worker opposes, informs the assignee and withholds nothing until a justice of the peace validates the assignment.","evidenceIds":["e3","e6","e7","e10"]},"conditions":[{"text":"The assignment must be in a deed separate from the main obligation, on pain of nullity; all notices of arts. 28 and 29 go by registered post or bailiff's writ, on pain of nullity (art. 30, § 1). This includes the worker's opposition and the employer's own notice of it to the assignee, for which no electronic route exists.","evidenceIds":["e1","e2","e8","e9"]},{"text":"Only the assignee's two notices to the employer (art. 28, 2° and 3°) may also go by an electronic procedure, and only with the prior agreement of sender and recipient; where the employer is a private undertaking, that procedure can take effect only once the royal decree setting its detailed rules is in force (art. 30, § 2). Whether such a decree exists was not found in the archive.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"The chapter does not apply (except arts. 34, second paragraph, and 34bis) when the assignment is made in an authentic deed.","evidenceIds":["e11"]},{"text":"This authentic-deed exception does not apply to an assignment made in the framework of a mortgage credit agreement governed by Book VII of the Code of Economic Law: art. VII.147/2, para. 1 (Title 4, Chapter 2, which applies only to mortgage credit) subjects it to arts. 27 to 35 except art. 34, so the separate-deed, opposition and no-withholding rules apply even when the assignment is in an authentic deed. For consumer credit, art. VII.89, para. 1 refers to arts. 27 to 35 without excluding art. 34.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The worker may oppose within 10 days after dispatch of the assignee's notice under art. 28, 1°; the employer informs the assignee within 5 days after dispatch of the worker's letter.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5, p-83f398a454ce6fc766591b23, p-888f8acfb006f03cc2aff938, p-b09b01a7dbd107609bf7238d, p-fa4067b01e59c94cc7e9b746; p-6599dbc135a0302c7ae14e29 and p-703d214a04f4b17b473f04c5 are context.","Arts. 28 and 31 (p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5) are context.","Out of Flie's scope (payroll); recorded because the employer has duties as ceded debtor.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: both periods of art. 29 run from dispatch ('na de verzending'), now stated in the timing. Coverage gap: the ceded debtor's further duties are not recorded in this or any other proposition: art. 32 (p-95214bec1a16b8573d9308c1; when the employment ends before the deductions reach the amount of a validated assignment, send the notice of art. 31, second paragraph, to the assignee with the total withheld) and art. 33 (p-e754293551c4721f3e247df9; when the employment ends before the amount is reached or when it is reached, give the worker a statement of the periodic deductions and the total).","LR5 improvement 2026-12-15: added the carve-out of Code of Economic Law art. VII.147/2, para. 1 (mortgage credit; arts. 27 to 35 apply except art. 34, so the authentic-deed exception does not) and the contrast with art. VII.89, para. 1 (consumer credit; art. 34 not excluded), with evidence e12 to e14; both articles are recorded in lk-e28fad42-2512-4d0b-b508-050150199e3f. Whether a given credit agreement is mortgage or consumer credit, and the form in which a particular assignment was made, are facts this record does not decide. Related provision not used as evidence: Civil Code art. 5.183 (civil-code-book-5-obligations-2022, p-5d96c4b317ced013d2f01e8e) applies to an assignment of income 'onverminderd' arts. 27 to 35 and requires a notice to the assignor with the dependent-child declaration form."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-01","evidenceIds":["e15","e16","e17","e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.147/2, Art. 27, Art. 28, Art. 29, Art. 30, Art. 31, Art. 34, Art. VII.2, Art. VII.89. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-11d64c79-134a-466e-877c-cc60acf721e9

- inputSha256: `7e66e847b339088c5fcca15065bbcc33a1b450cc39e7d3193179d452c606e9d7`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (context), rsz-withholding-overview/p-69258e4b53712e762acc1313 (cited), rsz-withholding-overview/p-1142618fc5f8ec7f8ab0642e (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), income-tax-code-art-393/p-b55a2e2c2d639a2d1ab69421 (context), income-tax-code-art-393/p-356c3025394cc8e9456234bb (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context), recovery-code-art-54/p-5998899fe58a59894274c8f7 (cited), recovery-code-art-54/p-c321c4a3656fc2aa98f03ac8 (context), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (context), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (context), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (cited), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), income-tax-decree-art-210/p-5517aa0011f42106a332a01e (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-11d64c79-134a-466e-877c-cc60acf721e9","kind":"financial","title":"Tax-part sanctions: fine of double the amount not withheld and joint liability","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Opdrachtgevers, aannemers en onderaannemers riskeren:\neen administratieve boete;"},{"id":"e4","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder."},{"id":"e5","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-5998899fe58a59894274c8f7","quote":"een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde."},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-ee3900eb7aca95b2eaf67fd9","quote":"De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e12","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had"},{"id":"e13","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;\n2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd."},{"id":"e14","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"Art. 210 treedt in werking op 01.01.2020"},{"id":"e15","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e16","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."}],"actor":{"text":"Principals, contractors and subcontractors that do not apply the tax withholding.","evidenceIds":["e3"]},"action":{"text":"Risk an administrative fine equal to double the amount that should have been paid over (law: art. 393 § 2 ITC 1992, where the art. 55 Recovery Code payments were not made) and joint liability for the co-contractor's tax and non-tax debts existing when the contract is concluded and arising during its performance (law: Recovery Code art. 54 §§ 1, 2 and 6).","evidenceIds":["e1","e2","e3","e4","e6","e8"]},"exceptions":[{"text":"The joint liability is not applied where the withholding and payment were correctly made at each payment to a co-contractor that had tax or non-tax debts at the moment of that payment (Recovery Code art. 55 § 4).","evidenceIds":["e9"]},{"text":"The tax joint liability of the principal or contractor does not apply where the social joint liability of art. 30bis § 3 or art. 30ter § 2 of the Act of 27 June 1969 has already been applied to the same principal or contractor (Recovery Code art. 54 § 7).","evidenceIds":["e10"]},{"text":"Recovery Code arts. 54 and 55 (joint liability and withholding, and so the fine for not paying over) do not apply to a principal who is a natural person, to the extent that this person has the works carried out purely for private purposes (Recovery Code art. 58).","evidenceIds":["e15"]},{"text":"Sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e16"]}],"quantities":[{"text":"Fine of twice the amount that should have been withheld and paid over; the King may set conditions for reducing it (art. 393 § 2 ITC 1992).","evidenceIds":["e1","e4","e5"]},{"text":"Reduced fine (art. 210 of the royal decree implementing the ITC 1992, in force 1 January 2020): for at most three infringements the fine is reduced to one eighth (first), one quarter (second) or one half (third), on condition that the contractor engaged had no tax or non-tax debts when the contract was concluded and that, when the infringement is established, that contractor either no longer has such debts, or still has them and the party that did not pay over has, at the administration's request, made the required payment within the period it set and proof of the payment is submitted.","evidenceIds":["e12","e13","e14"]},{"text":"Joint liability capped at 35% of the total price of the works excl. VAT (Recovery Code art. 54 § 4).","evidenceIds":["e7"]},{"text":"Where the withholding and payment were not correctly made at each payment, any amounts paid over are deducted from the amount for which the principal or contractor is held jointly liable (Recovery Code art. 55 § 4, second paragraph).","evidenceIds":["e11"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the archived law, which confirms the guidance: art. 393 § 2 ITC 1992 (in force 1 January 2020) doubles the amount not paid over as an administrative fine and lets the King set reductions; Recovery Code art. 54 (§§ 1, 2, 4, 6) gives the joint liability, capped at 35% of the price excl. VAT; art. 55 § 4 disapplies it where the withholding was correctly made at each payment. The earlier note that the 35% cap was only 'per the register' is replaced. The reductions of the fine are in art. 210 of the royal decree implementing the ITC 1992 (income-tax-decree-art-210).","LR5 improvement 2026-12-11: added the exception of Recovery Code art. 54 § 7 (no tax joint liability where the social joint liability of art. 30bis § 3 or art. 30ter § 2 was already applied to the same principal or contractor) and the deduction of amounts paid over of art. 55 § 4, second paragraph. The cascade of art. 54 § 8 and the assessment period of art. 354 ITC 1992 (not archived) are not modelled."]}
```

## lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4

- inputSha256: `530435bc7233901cbdcd6da00a73dfcbe34c58bc434d8ba42175a9fb3ba6b980`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4","kind":"threshold","title":"Art. 30quinquies § 4: when an employer is not a social-debt debtor (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"aan de genoemde Rijksdienst alle ge"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"iste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e9","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e10","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e11","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."}],"actor":{"text":"Employer assessed for the purposes of § 2, seventh paragraph (RSZ debtor status).","evidenceIds":["e1"]},"action":{"text":"Is not considered a debtor towards RSZ if it has sent all required declarations up to the penultimate expired quarter and owes no more than EUR 2,500.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The test matters to whoever engages the employer for removals activities: a principal that engages a contractor with social debts at the time the contract is concluded is jointly liable for those debts (§ 2). A principal is anyone who orders works to be carried out for a price (§ 1, 2°), so a construction company that orders removals activities is itself a principal (see lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Declarations up to and including the penultimate expired quarter.","evidenceIds":["e2"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts, for which the debtor test of this record is used. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Not more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or court costs.","evidenceIds":["e3"]}],"limitations":["Mirrors art. 30bis, § 3/1 for construction (where PC 124 fund conditions differ per register notes). Debtor status must come from RSZ, not be computed by Flie.","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. It applies directly where a construction company orders such removals activities for a price, because the test decides whether its contractor is a debtor for the joint liability of § 2, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go. Research proposition not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","The Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) are archived. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived."]}
```

## lk-177442f5-965f-49d0-8615-f2000ddd5676

- inputSha256: `e10ff8d71384b225f570a7801826a71ac979462dff833e64cda90dd67fb73bf4`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (context), rsz-withholding-overview/p-82748d2754e0597e53edb95b (cited), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (context), rsz-withholding-faq-invoice/p-7cd56ef9fff3f91ac7a313ec (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (cited), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (cited), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-177442f5-965f-49d0-8615-f2000ddd5676","kind":"obligation","title":"Invoice withholding for social and tax debts: at each payment, withhold and pay over where the co-contractor has debts at the moment of payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden."},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-82748d2754e0597e53edb95b","quote":"De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren."},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-7e97c5d518e9031e741e504a","quote":"Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e7","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten."},{"id":"e8","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-a8382f1f93e77579d87b517e","quote":"kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in\nparagraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit\nartikel."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55."},{"id":"e13","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e17","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e22","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e24","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e26","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e27","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e28","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"A principal paying a contractor, or a contractor paying a subcontractor, part or all of the price for the covered works (RSZ guidance: principals, contractors and subcontractors carrying out or having carried out the covered activities).","evidenceIds":["e1","e5","e7","e9"]},"action":{"text":"Law: at each payment of part or all of the price, withhold and pay over a percentage of the amount owed, excluding VAT, where the co-contractor has debts at the moment of that payment: 35% for social debts, paid to RSZ (art. 30bis § 4 of the Act of 27 June 1969); 15% for tax and non-tax debts, paid to the official designated by the King (Recovery Code art. 55 §§ 1-2); 15% for self-employed social debts established at the moment of payment from RSVZ's public database, paid to RSVZ (art. 15/1 § 6 of royal decree no. 38). The public databases of RSZ and FOD Financiën have probative force (art. 30bis § 4; Recovery Code art. 55 § 5); the RSVZ text says the payer 'kan ... op elk moment nagaan'. No separate statutory duty to check was found in the archived law texts: the RSZ guidance's 'moeten nagaan' (must check) is guidance wording. RSZ guidance names the accounts: FOD Financiën's account (tax) and 'Retenue Sociale Inhoudingen' (social; see conflict 24 for the RSVZ part).","evidenceIds":["e1","e2","e5","e7","e9","e10","e11","e12"]},"conditions":[{"text":"The co-contractor has social debts (RSZ or Fund), tax and non-tax debts, or self-employed social debts at the moment of the payment; for the RSVZ part, established at that moment from RSVZ's public database. Some sums do not count as debts (see the exceptions).","evidenceIds":["e2","e5","e7","e9"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having the works carried out exclusively (tax part: 'louter') for private purposes (art. 30bis § 10; Recovery Code art. 58; art. 15/1 § 7 of royal decree no. 38; the RSZ guidance says the same).","evidenceIds":["e3","e4","e13","e14","e15"]},{"text":"Social withholding (35%) only: not applicable to the payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and all of whose workers hold a valid posting certificate (art. 30bis § 4).","evidenceIds":["e16"]},{"text":"Tax part: sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e17"]},{"text":"RSZ part: debts under a payment plan obtained from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, are not taken into account in the RSZ databases if the debtor proves that the instalments are strictly respected (Act of 27 June 1969, art. 12, § 3, second paragraph). When an employer is not regarded as a debtor towards RSZ or a fund is in lk-78ea0afe-fcec-4587-8031-63462a9dc683.","evidenceIds":["e18","e19"]},{"text":"RSVZ part: not counted as social debts (royal decree no. 38, art. 15/1, § 1, 5°): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, amounts under a correctly observed payment plan, and amounts where the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (see lk-581d76b9 for the reading of 'en').","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"timing":[{"text":"The withholding and payment are made at ('bij') each payment of part or all of the price; the debt test is the moment of that payment.","evidenceIds":["e5","e7","e9"]}],"quantities":[{"text":"35% (social, RSZ), 15% (tax and non-tax) and 15% (self-employed social, RSVZ) of the amount owed excluding VAT; the RSZ and tax withholdings are limited to the co-contractor's debts at the moment of payment.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["The RSZ guidance quoted here is an archived web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The RSZ guidance quoted here sends the whole social part, including the RSVZ 15%, to RSZ's 'Retenue Sociale Inhoudingen' account; art. 53bis/2 of the royal decree of 17 July 2024 (royal-decree-2024-07-17) says the RSVZ amount is paid only by transfer to RSVZ's bank account. Law and guidance conflict; recorded in Q-e694eb3e (conflict 24). The company settles which account it uses; Flie makes no payment.","The obligation rests on the archived law: art. 30bis § 4 of the Act of 27 June 1969 (current version), arts. 55 and 58 of the Recovery Code (in force 1 January 2020) and art. 15/1 §§ 5-7 of royal decree no. 38 (consolidated text, royal-decree-38-1967; inserted by the Programme Act of 22 December 2023, in force 1 July 2024, §§ 5-6 as amended by the Act of 30 May 2026, in force 11 June 2026). The action states the law's trigger (debts at the moment of each payment, register Q-f4b4d169) and marks 'must check' as guidance wording, not a statutory duty. The scope of 'covered works' (art. 30bis § 1; Recovery Code art. 53, 1°) is not restated here. Flie computes no withholding and makes no payment.","The limitation of the withholding to the debts interacts with the debt-certificate mechanism for invoices of EUR 7,143 or more (art. 30bis § 4 of the Act of 27 June 1969; Recovery Code art. 55 § 5): where the co-contractor confirms higher debts or presents no certificate within the month, the payer withholds 35% of the invoice amount (social) or 15% of the amount owed excl. VAT (tax). That mechanism is stated in lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94 and lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, not here."]}
```

## lk-1a8dd339-ff40-47c9-9824-77aeb099ac62

- inputSha256: `fcdb662a206c0c3bed7eb6d445d3d63669c12ba012a4ae74a0f56c76b4f74c7a`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-5e6dd55c3438e9e5ac0e2235 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (cited), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (context), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (cited), temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), nar-cao-108-temporary-work-coordinated/p-a18cd34f3949bfd235a7ad80 (context), nar-cao-108-temporary-work-coordinated/p-6bb8afec6307f1b31b379a9b (cited), nar-cao-108-temporary-work-coordinated/p-054acb0e74e41511bdc10c13 (context), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (cited), nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (cited), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (context), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-d781be73cd923d2bff0ec3e9 (cited), nar-cao-108-temporary-work-coordinated/p-15dfbb64c4fc9bdc94e334cb (cited), nar-cao-108-temporary-work-coordinated/p-94ecfe6e9944522d82898b76 (cited), nar-cao-108-temporary-work-coordinated/p-b99aed30b8f780e8b9797567 (context), nar-cao-108-temporary-work-coordinated/p-a7a549161fbbfccbd2a30704 (cited), nar-cao-108-temporary-work-coordinated/p-f2eb84e3e94e1cd80644d0d0 (cited), nar-cao-108-temporary-work-coordinated/p-d492200b2426ca6cc882ecaa (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62","kind":"obligation","title":"Temporary Work Act art. 4: a contract for temporary work must be in writing by the start of work and state reason, duration, replacement reason and trial period; otherwise open-ended rules apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-eddad8ff3baf7756a324d0fa","quote":"wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten."},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"ondertekend met behulp van de elektronische handtekening die wordt gecre"},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6bb8afec6307f1b31b379a9b","quote":"§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende"},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij"},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-"},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-"},{"id":"e16","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-15dfbb64c4fc9bdc94e334cb","quote":"§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de\nvervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen\ndrie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-\ndistrictshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,\nde bevoegde mijningenieur op de hoogte brengen."},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de\nbij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-"},{"id":"e21","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-697e132e7c3bb0be7991295f","quote":"ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-\nperkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen\nmet een totale duur van maximaal drie maanden zijn echter mogelijk."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-d781be73cd923d2bff0ec3e9","quote":"De onder artikel 3, § 3 bedoelde vervanging is niet onderworpen aan bepaalde voorwaarden of modaliteiten."},{"id":"e25","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"§ 3. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nwerknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de onderneming ressor-\nteert."},{"id":"e26","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen zeven dagen die volgen op de aanvraag ervan, kan de werkgever overgaan tot de vervanging"},{"id":"e27","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"binnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst\nvan de instemming, hetzij na verloop van de termijn van zeven dagen."},{"id":"e28","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-\nheid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid."},{"id":"e29","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nrepresentatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-\nderneming ressorteert."},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-\nlijke arbeid"},{"id":"e31","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a7a549161fbbfccbd2a30704","quote":"gens het overlijden van de werknemer, wegens akkoord van de partijen om zonder opzeggingstermijn aan de\novereenkomst een einde te maken of wegens het ontslag van een werknemer om dringende reden, de werk-\ngever voorlopig overgaan tot de vervanging van de werknemer wiens arbeidsovereenkomst werd beëindigd\ngedurende een periode van ten hoogste vijftien dagen"},{"id":"e32","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"voorlopig een beroep doen op de tijdelijke ar-\nbeid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de\nrepresentatieve werknemersorganisaties"},{"id":"e33","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-\nnemers wordt gedaan."},{"id":"e34","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar"},{"id":"e35","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst"},{"id":"e36","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties"},{"id":"e37","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-d492200b2426ca6cc882ecaa","quote":"met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één\nmaand, die overschreden mag worden."},{"id":"e38","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-\ndrag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-\nmen."}],"actor":{"text":"Employer concluding a contract for the performance of temporary work directly with a worker (chapter I).","evidenceIds":["e1"]},"action":{"text":"Records the contract in writing at the latest when the worker starts, stating the reason and, where applicable, the duration and the reason for replacement, and the duration and rules of the trial period.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without such a writing the contract is governed only by the rules for open-ended contracts, but the worker may end it within seven days after starting without notice or indemnity.","evidenceIds":["e4","e5"]},{"text":"A contract signed with the eID electronic signature (or an equivalent one) equals a handwritten paper contract; the employer cannot be forced to introduce electronic contracts and the worker cannot be forced to conclude the contract with an electronic signature; a copy of the electronically signed contract must also be stored with an electronic archiving service provider, free of charge for the worker, for at least five years after the contract ends.","evidenceIds":["e10","e6","e7","e21","e22"]},{"text":"The reason and duration stated in the contract are bound by National Labour Council agreement no. 108 (coordinated with no. 108/2 of 24 July 2018), chapter II, for temporary work without an agency: replacing a worker dismissed with notice at most three months, and a worker dismissed for urgent reason at most six months, from the end of that contract (art. 3 §§ 1 and 2), and these replacements need the prior consent of the union delegation (where there is none, see the next condition), after which the employer informs the competent inspector (or mining engineer) within three working days of receiving it (art. 4 § 2); replacing a worker whose contract ended in another way at most three months from the end of that contract, without consent, extendable by at most three months in total with the same consent and notice (art. 3 § 3, art. 4 §§ 1 and 2); a temporary increase in work only with the prior consent of the union delegation (where there is none, see the next condition), on a request stating the number of workers concerned and the period, never covering more than one calendar month (except for work abroad, art. 5 § 4) and renewable, with notice to the art. 4 § 2 official within three working days of receiving the consent (art. 5 § 1); exceptional work at most three months (art. 6 § 2), with further steps for the work of art. 6 § 1, 5° (see below).","evidenceIds":["e11","e12","e13","e18","e14","e19","e20","e15","e16","e17","e23","e24","e37"]},{"text":"Without a union delegation the employer must first ask the consent of the workers' organisations represented in its joint committee, both for the replacements that need consent and for a temporary increase in work. It may start once they consent or if no answer comes within seven days after the request, and informs the art. 4 § 2 official within three working days of the consent or of the end of the seven days. If the organisations disagree, it asks that official within three working days to reconcile them, and without a favourable opinion of the official within seven days after he was informed it may not use temporary work (art. 4 § 3, art. 5 § 2).","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"Exceptional work of art. 6 § 1, 5° (short specialised assignments that need particular professional skill): the employer informs the competent official at least 24 hours ahead, first turns to the director of the subregional employment service, and asks the prior consent of the union delegation or, failing one, of the representative workers' organisations in its joint committee (art. 6 § 3).","evidenceIds":["e34","e35","e36"]}],"exceptions":[{"text":"Chapter I does not apply when the parties agree to apply the general rules of other employment-contract laws (art. 6).","evidenceIds":["e9"]},{"text":"Without a union delegation the employer may provisionally start temporary work for at most fifteen days from the day of the request to the workers' organisations: to replace a worker whose contract ended by death, by agreement without notice or by dismissal for urgent reason (art. 4 § 4), and for a temporary increase in work, but within one calendar year only for the first request per technical business unit and category of workers (art. 5 § 3). It stops this employment at once if temporary work turns out not to be allowed; the worker keeps the right to the wage due until the end of the term for which he was hired.","evidenceIds":["e31","e32","e33","e38"]}],"timing":[{"text":"The trial-period statement requirement applies from 10 November 2022.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-d048651c742be8156407bc54, p-eddad8ff3baf7756a324d0fa).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Flie does not draft contracts; this informs the onboarding checklist of a directly hired temporary worker.","9 December 2026, archived texts: National Labour Council agreement no. 108, coordinated with no. 108/2 (source nar-cao-108-temporary-work-coordinated), was read and the durations and consent of its arts. 3, 5 and 6 are recorded. Not recorded: the list of exceptional works in art. 6 § 1, whose points 2° and 4° have their own prior-agreement conditions (see lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6), and the route where no joint committee is competent or it does not function (organisations represented in the National Labour Council). To which works the second and fourth paragraphs of art. 6 § 3 (employment service, consent) apply is read from their place after the first paragraph, which names only art. 6 § 1, 5°. The saved file is the Council's coordinated text, not the Gazette publication of the binding royal decree.","LR5 improvement 2026-12-11: added from the archived coordinated text of agreement no. 108 that the replacements of art. 3 §§ 1 and 2 need the prior consent of the union delegation with notice to the inspector within three working days of receiving it (art. 4 § 2), and that for a temporary increase in work the request states the number of workers and the period and the art. 4 § 2 official is informed within three working days of the consent (art. 5 § 1). The royal decrees making agreements no. 108 and 108/2 generally binding are not archived; their publication wording is unknown.","9 December 2026, later saved texts: National Labour Council agreement no. 108/3 of 29 November 2022 is archived (source nar-cao-108-3-temporary-agency-work-2022) and was read in full. It changes only art. 34 § 1, 2° of agreement no. 108 (information on successive daily contracts) from 1 January 2023, so the provisions recorded here from the coordinated text up to no. 108/2 (arts. 1, 3, 5 and 6) are not affected by it. The royal decree making no. 108/3 generally binding is not archived.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `c3f70bed629da28b1cbf92aefd502dd93ca5df2fc9cbbf368d4727570b2c31dc`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e7"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the whole-Sunday work of art. 2 of the decree is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e5","e27"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop or activity of this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}]}
```

## lk-43826326-b270-4e54-a22a-4af35ab12520

- inputSha256: `eca5ec3731c36168b9554ee5970046a269486e23de83271833db9d2e9bc1587b`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ff764d49b8bd4664402c844 (context), subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (cited), subcontracting-act-2024-05-15/p-a98a1dacbdc691482eaab98d (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context), wage-protection-act-1965/p-fb9c11f47c62cace6f69b970 (cited), wage-protection-act-1965/p-f60d41fe83b190fc6ddd74eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43826326-b270-4e54-a22a-4af35ab12520","kind":"obligation","title":"Wage Protection Act art. 35/15 § 3: restricted, logged consultation of the removals wage-debt database","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-fb9c11f47c62cace6f69b970","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e11","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen"},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld"}],"actor":{"text":"Company consulting the wage-debt database (a party that has, or considers having, removals done by a contractor, or that may be jointly liable through an indirect subcontractor).","evidenceIds":["e1"]},"action":{"text":"May consult only for the stated purposes (to learn that a listed removals undertaking it has contracted with or considers contracting with, or that comes in as an indirect subcontractor, does not meet the wage conditions applicable in Belgium, and that it risks joint liability as a result), is controller for each consultation and must be able to justify it under data protection law; its connection data are logged.","evidenceIds":["e1","e2","e3","e11","e12"]},"exceptions":[{"text":"A natural person having removals done exclusively for private purposes cannot consult.","evidenceIds":["e4"]}],"timing":[{"text":"Entry into force: art. 161 of the Act of 15 May 2024, which inserts art. 35/15 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/15 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Connection data kept five years from entry; listed identification data kept at most five years from entry.","evidenceIds":["e3","e5"]}],"limitations":["Parallels art. 12, § 4 of the Act of 27 June 1969 for social-debt databases (art. 202). Usage policy and royal decree conditions not found in the archive (see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that has, or considers having, such removals work done by a contractor: that company may consult the database and is then bound by the rules of this record, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/15 in the archived Wage Protection Act matches. Still open: the usage policy and the royal decree setting the conditions of consultation, if one exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e10","e6"],"note":"Art. 35/15 of the Wage Protection Act of 12 April 1965 was inserted by art. 161 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61327fd3-8758-4ff7-8109-343267a227fe

- inputSha256: `65a9972c941d3c18b61d2944ab47f77b4ccae11ce6bcf2d027e969a9f09acc09`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), social-security-act-1969-fr/p-23e31f71639bc88e6a595464 (context), social-security-act-1969-fr/p-6cd5947d41e9a1da4ce445b7 (cited), social-security-act-1969-fr/p-f2ded16eb03950c166f3d38f (context), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (cited), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61327fd3-8758-4ff7-8109-343267a227fe","kind":"financial","title":"Art. 30quinquies § 3: cascading joint liability up the removals chain after 30 days","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"zullen de opdrachtgever, de aannemer bedoeld in "},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e9","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e10","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e11","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e12","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e13","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden"},{"id":"e14","sourceId":"social-security-act-1969-fr","passageId":"p-6cd5947d41e9a1da4ce445b7","quote":", ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"}],"actor":{"text":"The contractor referred to in § 8 and every intervening subcontractor in a removals chain. The principal (opdrachtgever) is named in the Dutch text only; the French text names only the contractor and the intervening subcontractors (see the language conflict in the conditions).","evidenceIds":["e1","e14"]},"action":{"text":"Become jointly liable when sums claimed from a subcontractor under § 2, first and second paragraphs, are not (fully) paid; liability applies first to the contractor that engaged the defaulting subcontractor, then cascades to contractors intervening at an earlier stage. Neither language version extends the cascade to the principal.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Language conflict on the principal: the Dutch text of art. 201 of the Act of 15 May 2024 (and the Dutch consolidation) makes 'de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer' jointly liable; the French Justel consolidation of art. 30quinquies, § 3 names only 'l'entrepreneur visé au § 8, ainsi que chaque sous-traitant intervenant'. Both language versions are authentic and no archived instrument settles the difference, so the principal's liability under § 3 is unknown: show both readings; the contractor's and the intervening subcontractors' liability is the same in both. The authentic French text of art. 201 in the Belgian Official Gazette was not read (only the Justel consolidation). A principal is anyone who orders works to be carried out for a price (§ 1, 2°), so the question also concerns a construction company that orders removals activities.","evidenceIds":["e1","e14","e16"]}],"exceptions":[{"text":"Art. 30quinquies, § 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes, so such a principal is not liable under § 3 on either reading.","evidenceIds":["e15"]}],"timing":[{"text":"Cascade applies if the first contractor has not paid within thirty days after a registered formal notice was sent.","evidenceIds":["e3"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027. This is the default value under D-047877e9; RSZ guidance gives a different reading (next item).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Conflicting official guidance, not law and not the default: news items dated 23 October 2026 on two RSZ pages say that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), the attendance registration, the invoice withholding for social debts and the joint liability for social debts. The notice expressly names the joint liability for social debts, which this record states. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e9","e10","e11","e12","e13"]}],"quantities":[{"text":"30 days.","evidenceIds":["e3"]}],"limitations":["Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. It matters to companies that also perform removals and to a construction company that orders such removals activities for a price, which is then itself a principal (§ 1, 2°): whether it is liable under § 3 is unknown (see the conditions), but § 2 makes it jointly liable for the social debts of a contractor it engages itself (lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1).","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged.","LR5 improvement 2026-12-12: the Dutch text of art. 30quinquies, § 3 (art. 201, passage p-995d9c210ad6d865ec04df83) includes the principal; the French Justel consolidation (social-security-act-1969-fr, passage p-6cd5947d41e9a1da4ce445b7) does not. Both readings are shown and the principal's § 3 liability is unknown. Under D-047877e9 this conflict is recorded as row 70 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. The § 10 exclusion for a private natural-person principal is added as an exception.","LR5 improvement 2026-12-12: authority conflict on legal force. The RSZ notice of 23 October 2026 (rsz-withholding-overview, passage p-d1e19cd9b3e9dc0a6018bc3e; rsz-ciao-employer-page, passage p-adde38ff67dfbc2ddda3fed0; guidance, not law) announces a temporary suspension of the removal-activity chain declaration, attendance registration, invoice withholding for social debts and joint liability for social debts. The notice expressly names the joint liability for social debts, which this record states. Following D-047877e9, guidance never changes the default: the statutory latest date of 1 January 2027 (art. 204) stays the default, and the suspension is shown as a second reading only, never as law or as a postponement. The conflict is recorded as row 69 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Re-check the Belgian Official Gazette for an instrument postponing chapter 12 before relying on either reading."]}
```

## lk-66525bae-6be6-4af1-891c-6fd250d5a6a2

- inputSha256: `fa5418d04fa9f9cb5b0910751db8ae94829f08920ab905184b68fa5a3cd1c561`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (cited), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), social-security-act-1969/p-e04a28d4744696db1918b25f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66525bae-6be6-4af1-891c-6fd250d5a6a2","kind":"financial","title":"Art. 30quinquies (future): 5% of unregistered removal works; § 10 excludes only the private-purpose principal, not expressly the contractor or subcontractor","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e7","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e8","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e9","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De ketenaangifte;"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8"}],"actor":{"text":"A contractor that does not comply with the § 8 registration duty; a subcontractor that does not inform the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Owes RSZ a sum on the works not registered (or, for a subcontractor, the works it entrusted to its subcontractors).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Art. 30quinquies, § 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes. On its wording this excludes that principal, not the contractor or the subcontractor. Whether the contractor's § 8 registration duty, the subcontractor's § 8 duty to inform the contractor, and so the § 9 sums, still apply where the principal is such a person is not expressly settled by the text (§ 8 itself lists identification data for a principal who is a private natural person); do not read it as an exemption for the contractor or subcontractor.","evidenceIds":["e3","e10"]}],"timing":[{"text":"Law: art. 201 of the Act of 15 May 2024, which inserts art. 30quinquies, is in chapter 12 of that Act, which enters into force on a date set by the King by decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204).","evidenceIds":["e5"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), which corresponds to the § 8 registration duty; that the sum of this record is affected is an inference from its sanctioning that duty, as the notice does not name it. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"5% of the total amount of the works excluding VAT.","evidenceIds":["e1"]},{"text":"The sum claimed from the contractor is reduced by the amount the subcontractor actually paid to RSZ under the second paragraph (§ 9, first paragraph).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and art. 204 of that Act (subcontracting-act-2024-05-15) puts its chapter 12 into force on a date the King sets, at the latest 1 January 2027. No such decree was found in the archive.","LR5 improvement 2026-12-11: art. 30quinquies, § 1, 1° (inserted by art. 201 of the Act of 15 May 2024, chapter 12 'Verhuisactiviteiten') limits 'activiteiten' to the removals activities of art. 4/2 of the royal decree of 22 January 2010; this proposition concerns removals, not construction works, and matters only to a company that also carries out or subcontracts removals. Added the § 9 reduction of the contractor's sum by what the subcontractor actually paid, and cited art. 204 for the latest 1 January 2027 date instead of project notes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67be3567-b749-4481-b104-157b6a8b0aef

- inputSha256: `4830661b4287cc96a2b2a7e1943a0c2b8d5f399c3d80fee59eacd8255fa65c92`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (cited), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67be3567-b749-4481-b104-157b6a8b0aef","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 3: for special and passing circumstances or an event, whole-day work on three Sundays a year and on three more under pay agreements, for volunteers only; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :\n- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :\n- zij vrijwilligers zijn;"},{"id":"e6","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;\n- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert."},{"id":"e7","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte."},{"id":"e8","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e9","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003"},{"id":"e10","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"May employ workers the whole day on three Sundays per calendar year of their own choice, and on three additional Sundays under the conditions below.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Trigger: special and passing circumstances, or any event or braderie.","evidenceIds":["e2"]},{"text":"Three additional Sundays: the employer is bound by a collective agreement of its competent joint body that regulates pay and conditions for them. Failing that, and where a works council or union delegation exists in the undertaking, it must conclude a company collective agreement; failing that, and again where such a body exists, an individual arrangement that pays these Sundays at least 100% more than the wage for weekday work.","evidenceIds":["e3","e4"]},{"text":"The workers are volunteers, usually work in the shop that may be open under the Act of 22 June 1960 (the reference still printed in art. 3; that Act is reported to be repealed, see the limitations) and are on the staff register of the undertaking that operates the shop.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the Sunday work of art. 3 of the decree is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e10","e33"]}],"timing":[{"text":"At least twenty-four hours ahead the employer informs the district head of the social-law inspection competent for the shop and the union delegation.","evidenceIds":["e7"]},{"text":"The decree is in force from 15 December 1987; the first paragraph of art. 3 was replaced by the royal decree of 27 November 2007, in force 21 December 2007.","evidenceIds":["e8","e9","e24"]}],"quantities":[{"text":"Three Sundays, plus three additional Sundays, per calendar year; at least 100% more pay under an individual arrangement.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","What applies to the three additional Sundays in an undertaking without a joint-body agreement and without a works council or union delegation is not stated in the text and stays unknown.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only three plus three Sundays a year (royal decree of 3 December 1987, art. 3).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop or activity of this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday.","Art. 3 of the decree still refers to the Act of 22 June 1960 on the weekly rest day for deciding which shop may be open. Reported by secondary sources, not verified in the archive: that Act was repealed by the Act of 10 November 2006 on opening hours in trade, crafts and services, which now governs shop opening. How the reference in art. 3 is to be read since then was not established."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: three plus three Sundays a year (royal decree of 3 December 1987, art. 3)."}]}
```

## lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38

- inputSha256: `d654f973473b29b0796c17677f4437ed57525a2dbe1b70722c89b30049a49f1d`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (cited), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38","kind":"financial","title":"Art. 30quinquies § 5: 35% withholding on payments to a removals (sub)contractor with social debts","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"die geen sociale schulden in Belgi"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e13","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e14","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e15","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e17","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in"},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"}],"actor":{"text":"Principal or contractor paying all or part of the price to a removals contractor or subcontractor that has social debts at the time of payment. A principal is anyone who orders works to be carried out for a price (§ 1, 2°), so a construction company that commissions removal activities is itself a principal.","evidenceIds":["e1","e19"]},"action":{"text":"Withhold 35% of the amount owed (excl. VAT) and pay it to RSZ; correct withholding on every payment removes the § 2 joint liability.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Withholding limited to the co-contractor's debts at the time of payment.","evidenceIds":["e2"]},{"text":"For invoices of at least EUR 7,143, invite the co-contractor to provide a debt certificate; if debts exceed the withholding or no certificate arrives within a month, withhold 35% of the invoice.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not applicable to a non-Belgian-established employer without Belgian social debts whose workers all hold a valid posting certificate.","evidenceIds":["e6","e7"]},{"text":"Art. 30quinquies, § 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes, so such a principal has no withholding duty under § 5.","evidenceIds":["e18"]}],"timing":[{"text":"Check at the moment of payment; certificate within one month of request.","evidenceIds":["e1","e5"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027. This is the default value under D-047877e9; RSZ guidance gives a different reading (next item).","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Conflicting official guidance, not law and not the default: news items dated 23 October 2026 on two RSZ pages say that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), the attendance registration, the invoice withholding for social debts and the joint liability for social debts. The notice expressly names the invoice withholding for social debts, which this record states. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"35% excl. VAT; certificate threshold EUR 7,143 (adjustable by the King).","evidenceIds":["e1","e4"]}],"limitations":["Database of art. 184 consulted to establish the obligation. Mirrors art. 30bis, § 4 for construction; RSZ status must be read from the official service.","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. It applies directly to a construction company that commissions such removal activities for a price, which is then itself a principal (§ 1, 2°) bound to withhold under § 5, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged.","LR5 improvement 2026-12-12: the § 10 exclusion for a private natural-person principal is added as an exception (passage p-84a7113fb4adee4aa17f1235).","LR5 improvement 2026-12-12: authority conflict on legal force. The RSZ notice of 23 October 2026 (rsz-withholding-overview, passage p-d1e19cd9b3e9dc0a6018bc3e; rsz-ciao-employer-page, passage p-adde38ff67dfbc2ddda3fed0; guidance, not law) announces a temporary suspension of the removal-activity chain declaration, attendance registration, invoice withholding for social debts and joint liability for social debts. The notice expressly names the invoice withholding for social debts, which this record states. Following D-047877e9, guidance never changes the default: the statutory latest date of 1 January 2027 (art. 204) stays the default, and the suspension is shown as a second reading only, never as law or as a postponement. The conflict is recorded as row 69 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Re-check the Belgian Official Gazette for an instrument postponing chapter 12 before relying on either reading."]}
```

## lk-79fb9466-be53-4844-bf4d-8cd297f01657

- inputSha256: `1b1f8f17c6c5b4153f379c44ebd2bcdff7e8ebcd9a8acfad014623d5d415d410`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-1db3c3d98a6293750a5dd983 (context), wage-protection-act-1965/p-9b60b0cb5a9bb563c4311a5a (cited), wage-protection-act-1965/p-27c2e51343f7ce75089fcc09 (cited), wage-protection-act-1965/p-cb9b98830cf8341554c19cd8 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), employment-contracts-act-1978/p-45b96be775c03d3b5544ce68 (context), employment-contracts-act-1978/p-747acc2dd3d0f91862af2a50 (cited), employment-contracts-act-1978/p-fc44a14c0d29e01167b72927 (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79fb9466-be53-4844-bf4d-8cd297f01657","kind":"deadline","title":"Wage Protection Act art. 11: when employment ends, the remaining wage is paid without delay and at the latest on the first regular pay day after the end","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-27c2e51343f7ce75089fcc09","quote":"De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"<W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"onverminderd, wat betreft de handelsvertegenwoordigers, het bepaalde in de wet tot instelling van hun statuut."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-747acc2dd3d0f91862af2a50","quote":"is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-747acc2dd3d0f91862af2a50","quote":"Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-747acc2dd3d0f91862af2a50","quote":"bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage still owed without delay when the employment ends.","evidenceIds":["e1"]},"conditions":[{"text":"Means of payment: wages are paid in scriptural money, and by hand only where a collective agreement of a joint body, an implicit agreement or a custom in the sector provides for it (general rule of art. 5, § 1; details in lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09). Art. 11, second paragraph, adds that the final wage must be paid through the post office or a bank if the worker asks for it. Postal or bank charges may not be deducted.","evidenceIds":["e2","e3","e10"]},{"text":"Context (art. 12): a final-settlement receipt given by the worker is only a receipt and waives no rights.","evidenceIds":["e4"]}],"exceptions":[{"text":"Commercial representatives: art. 11 applies without prejudice to the rules of the act establishing their statute. Under art. 99 of the Employment Contracts Act of 3 July 1978 the employer pays them the full commission on all accepted orders within thirty days after the end of the contract; the commission of art. 91 (orders the representative brought in, even if accepted after the end of the contract) and art. 93, second paragraph (business in an exclusive clientele or sector concluded after the end, where the order was passed on during the contract) is paid within thirty days after the order is accepted; the commission of arts. 92 and 94 (certain later orders, and staggered deliveries) is paid at the latest before the end of the fourth and of the seventh month after the end of the contract respectively.","evidenceIds":["e7","e8","e9","e12"]}],"timing":[{"text":"At the latest on the first pay day following the date the employment ends.","evidenceIds":["e1"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-27c2e51343f7ce75089fcc09, p-9b60b0cb5a9bb563c4311a5a; p-27c2e51343f7ce75089fcc09 is context.","Art. 12 (p-27c2e51343f7ce75089fcc09) is context.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5","e6","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5, Art. 11, Art. 12; the quoted parts of Art. 11 itself date from 1 October 1992 at the latest. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82254ddd-d871-43b6-9091-b0ea3756481f

- inputSha256: `fb8fbd3732b03dea171b655921911800a6901ace0bebd632b277cf2cd8baa078`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-0a88afbe7a51d152f47a0e33 (context), various-fiscal-provisions-act-2024-05-12/p-586c458d4878a2334fd74dd4 (cited), various-fiscal-provisions-act-2024-05-12/p-e30bd877c4550155cdeee4b9 (cited), various-fiscal-provisions-act-2024-05-12/p-98820bdd8b2f43f17f993f05 (cited), various-fiscal-provisions-act-2024-05-12/p-c7e40971f899372709f2ae74 (context), various-fiscal-provisions-act-2024-05-12/p-2492181937206913f2ab9310 (cited), various-fiscal-provisions-act-2024-05-12/p-19c777947922027fe031bf38 (cited), various-fiscal-provisions-act-2024-05-12/p-5c7638e7d7931eecfa89dc02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-82254ddd-d871-43b6-9091-b0ea3756481f","kind":"financial","title":"Tax credit for employers that raise their contribution to employees' train season tickets to at least 79.3% of the price, for contributions paid from 1 January 2024 to 31 December 2027 (Act of 12 May 2024, arts. 56 to 61)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-98820bdd8b2f43f17f993f05","quote":"Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2492181937206913f2ab9310","quote":"de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-19c777947922027fe031bf38","quote":"Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;"},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling"},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever"},{"id":"e17","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"tussenkomst van de werkgever: de tussenkomst in een treinabonnement die bij toepassing van artikel 38, § 1, eerste lid, 9°, a, van het Wetboek is vrijgesteld van inkomstenbelastingen, desgevallend beperkt tot de tussenkomst die zou verschuldigd zijn voor een treinabonnement voor dezelfde periode/duur en dezelfde afstand in tweede klasse;"},{"id":"e18","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"verhoogde tussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een treinabonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst op de datum van de betaling of toekenning van de tussenkomst van de werkgever en, anderzijds, de prijs van het referentie-abonnement voor dezelfde afstand op diezelfde datum"},{"id":"e19","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"wat de aan de belasting van niet-inwoners onderworpen belastingplichtigen betreft, enkel verleend voor de tussenkomst van de werkgever die, de toepassing van paragraaf 4 buiten beschouwing gelaten, drukt op de in België behaalde of verkregen inkomsten"}],"actor":{"text":"Private-sector employer subject to the Act of 5 December 1968 on collective labour agreements (and certain listed public companies).","evidenceIds":["e3"]},"action":{"text":"Receives a tax credit, set off against its income tax, with any part that cannot be set off refunded if it is at least EUR 2.50, for the increase of its contribution to employees' train season tickets.","evidenceIds":["e4","e9"]},"conditions":[{"text":"The increased employer contribution reaches at least 79.3% of the price of the reference season ticket (one year, second class) for the same distance, both taken on the date the contribution is paid or granted, and is laid down without time limit in a collective agreement, work rules or individual employment contract.","evidenceIds":["e4","e6","e18"]},{"text":"The King may set how the employer proves that the conditions are met.","evidenceIds":["e10"]}],"exceptions":[{"text":"For a taxpayer subject to the non-resident income tax, the credit is given only for contributions borne by its income obtained in Belgium that is subject to one of the Belgian income taxes named in art. 57. No credit for contributions to employees who receive a mobility budget from the same employer, for contributions borne by a foreign establishment, for season tickets under the third-party payer scheme of the public service contract with the railway operator, or to the extent the contribution is reimbursed by third parties.","evidenceIds":["e5","e12","e13","e14","e19"]}],"timing":[{"text":"Contributions paid or granted from 1 January 2024 to 31 December 2027.","evidenceIds":["e11"]}],"quantities":[{"text":"Credit = contribution paid in the period divided by the increased contribution percentage, times the increase percentage (the increased contribution percentage minus the reference contribution percentage, capped at 7.5 points). The contribution counts only in so far as it is exempt from income tax under art. 38, § 1, first paragraph, 9°, a, of the Income Tax Code 1992 and, where applicable, only up to the contribution that would be due for a second-class season ticket for the same period and distance (art. 56, 3°); the part of a contribution to a first-class ticket above that limit gives no credit. The reference contribution is the share of the price of the reference season ticket (one year, second class) that a collective or individual agreement or the work rules imposed on the employer on 31 December 2023, at the price of that date, counted as at least 59.57%. The credited part of the contribution is not deductible as a business expense.","evidenceIds":["e1","e2","e7","e8","e15","e16","e17"]}],"limitations":["Research package rq-7638436b2831e1bbc6578a3ee9f7c8e8 (art. 60 in rq-645dcf00dcd4ad09db88966566de31fb; art. 61 context passage p-19c777947922027fe031bf38).","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Proof rules set by the King (art. 60) are not archived.","For Flie: commuting allowances are payroll data; Flie's payroll export does not calculate tax credits.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8827a7f8-3633-4d43-bf57-c4f7810137f6

- inputSha256: `30d9c0d780d816a882b45500b42e0eba6ed682281d9901d7643d35c437985423`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-a45996409c242f3e3ff2b82b (context), subcontracting-act-2024-05-15/p-1ff764d49b8bd4664402c844 (cited), subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-b529326b285dd021b230a4da (context), wage-protection-act-1965/p-712d507d44e2c32ea78a1e09 (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8827a7f8-3633-4d43-bf57-c4f7810137f6","kind":"definition","title":"Wage Protection Act art. 35/14: wage owed and wage-debt database (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-712d507d44e2c32ea78a1e09","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 160, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"}],"actor":{"text":"Principals, contractors and intermediate contractors in a removals subcontracting chain. A principal is anyone who orders a contractor to carry out work, or have it carried out, for payment (art. 35/14, 2°), so a construction company that orders removals work is itself a principal.","evidenceIds":["e3","e9"]},"action":{"text":"Defines wage owed (unpaid wage within the Wage Protection Act, excluding termination indemnities) and the FPS Employment wage-debt database used to check whether removals contractors and subcontractors pay wages on time.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Entry into force: art. 160 of the Act of 15 May 2024, which inserts art. 35/14 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/14 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that orders such removals work for payment, which is then the principal, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/14 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e4"],"note":"Art. 35/14 of the Wage Protection Act of 12 April 1965 was inserted by art. 160 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a99add41-c04a-4106-b282-ef247833f08b

- inputSha256: `bba3de2f9b18e6c825ec58c1c87194901267e28689491ac45fa9111bcd716c1d`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-b14b4439d4fb1ef995074b12 (context), subcontracting-act-2024-05-15/p-c62810d2148c117c84e50dc6 (cited), subcontracting-act-2024-05-15/p-3219cbcb43cc7387bae6d9e9 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), subcontracting-act-2024-05-15/p-e7c24ca92970f1e79e4f7d75 (context), subcontracting-act-2024-05-15/p-22704dfbb1900e3462e8387d (cited), subcontracting-act-2024-05-15/p-c45b36694943ab18ef2cf119 (context), subcontracting-act-2024-05-15/p-46db3e17683b078b0f3ec43a (cited), subcontracting-act-2024-05-15/p-a8b92e6dce678896960f4348 (cited), subcontracting-act-2024-05-15/p-24776184f99dae71a37f70a0 (cited), subcontracting-act-2024-05-15/p-3cd605190433c6de16bb1495 (cited), subcontracting-act-2024-05-15/p-cd32204b87b4b843c4071417 (context), subcontracting-act-2024-05-15/p-c36b53952e90e5bd98629b00 (cited), subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a99add41-c04a-4106-b282-ef247833f08b","kind":"obligation","title":"Act of 15 May 2024 art. 182: electronic presence registration at removals workplaces","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door middel van een elektronisch aanwezigheidsregistratiesysteem, of;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e11","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e12","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De aanwezigheidsregistratie;"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-22704dfbb1900e3462e8387d","quote":"Elke aannemer op wie een opdrachtgever een beroep doet voor verhuisactiviteiten is ertoe gehouden het registratiesysteem te gebruiken."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-22704dfbb1900e3462e8387d","quote":"Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats waar verhuisactiviteiten worden verricht, registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a8b92e6dce678896960f4348","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat."},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-24776184f99dae71a37f70a0","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats te registreren."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3cd605190433c6de16bb1495","quote":"De verplichtingen in verband met de aanwezigheidsregistratie die in toepassing van deze afdeling berusten bij de werkgever, zijn,"},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3cd605190433c6de16bb1495","quote":"ten laste van de gebruiker."},{"id":"e22","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c36b53952e90e5bd98629b00","quote":"Met een sanctie van niveau 3 worden bestraft:"},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c36b53952e90e5bd98629b00","quote":"de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 182, op artikel 192, tweede tot vierde lid, op artikel 193, op artikel 194 en op artikel 195, tweede en derde lid,"}],"actor":{"text":"Each contractor and subcontractor for removals activities, which must use the registration system or an equivalent method (art. 192) and see to it that every person working on its order registers (art. 194); and every natural person working at a workplace where removals activities are carried out, who must register the start and end of his activities there (art. 196) (scope in arts. 180-181).","evidenceIds":["e1","e13","e14","e16","e19"]},"action":{"text":"Presence is registered by an electronic presence registration system (government database plus registration device) or by another automatic method offering equivalent guarantees.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"An alternative automatic method is allowed only with equivalent guarantees and proof that start and end of activities are actually registered.","evidenceIds":["e3","e4"]},{"text":"Each contractor and subcontractor ensures that the data concerning its own undertaking are actually and correctly registered and sent to the database, and that every natural person working on its order registers at the moment the activities at the workplace begin and end; if it engages a subcontractor, it takes measures so that this subcontractor registers and sends all data (art. 194).","evidenceIds":["e15","e16","e17"]},{"text":"The employer gives its workers a means of registration compatible with the device used at the workplace (art. 195). For temporary agency workers the employer's obligations on presence registration rest on the user (art. 197).","evidenceIds":["e18","e20","e21"]},{"text":"Contractors and subcontractors that breach art. 182 are punished with a level 3 sanction (Social Penal Code art. 137/6, inserted by art. 199).","evidenceIds":["e22","e23"]}],"timing":[{"text":"Chapter 12 enters into force on a date set by royal decree, at the latest 1 January 2027.","evidenceIds":["e6"]},{"text":"Justel's list of implementing decrees of the Act of 15 May 2024 (SECONDARY, a listing, not law) names two decrees only: the royal decree of 7 January 2025 fixing the start of sections 2 to 4 of chapter 11 and of art. 178, and a royal decree of 27 November 2024 on the SIOD scientific committee. None sets the start of chapter 12, and none sets the equivalent guarantees for another automatic registration method; on the saved texts chapter 12 therefore enters into force under art. 204 on 1 January 2027, its latest date.","evidenceIds":["e7","e8","e9","e6"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page Check in and out at work says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the attendance registration (aanwezigheidsregistratie), which corresponds to art. 182 of this record. The notice cites no legal instrument, gives no end date and does not name art. 182; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 182 from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e10","e11","e12"]}],"limitations":["Arts. 180-181 limit scope to removals subject to an art. 30quinquies, § 8 declaration and define workplace as the start and end place of the removal. Justel's list (December 2026) shows no royal decree on equivalent guarantees, so what counts as an equivalent automatic method is not yet defined by any saved text.","This parallels the construction presence registration (Checkinatwork) but is a separate statutory regime; no regulatory register entry is linked to removals presence registration, so regulatoryIds is empty.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Chapter 12 enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Justel's list of implementing decrees of the Act (`social-penal-code-act-2024-05-15-implementing-decrees-list`, SECONDARY, a listing and not law, archived in December 2026) shows no such decree, so on the saved texts the statutory latest date of 1 January 2027 applies, unless a decree published after that listing sets an earlier date. A listing cannot prove that no decree exists: check the Official Gazette before relying on the date.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the limitations that said the start decree and the decree on equivalent guarantees 'were not read' are corrected: Justel lists neither, so the latest date of 1 January 2027 applies (new timing claim) and no saved text yet defines equivalent guarantees. Claims otherwise unchanged.","The supply, placement and functioning of the registration device (art. 193) are in lk-04e71ef5-bd9e-4821-beb2-6138f1276481 and the passing on of the system down the chain (art. 192) in lk-b376fa89-d726-4be2-8c0c-f0529ad3a5e0."]}
```

## lk-b72da3c7-1787-403e-8da5-2afb7f553793

- inputSha256: `f75af521fcf5c166fb396322574935349f2c7ae53d2a2f1f537ae9980f42b297`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-c5ea62a9a9e6f17dd3935988 (context), subcontracting-act-2024-05-15/p-451fd146a9729a9ca9b7dd23 (cited), subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (cited), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (context), social-penal-code-2010/p-a0fd7920450c2c9776a6e431 (context), social-penal-code-2010/p-cc2aaaa9cb0b0ab4a6440998 (cited), social-penal-code-2010/p-bb0677ef650701806fbc4fc4 (context), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b72da3c7-1787-403e-8da5-2afb7f553793","kind":"definition","title":"Wage Protection Act art. 35/6/6 (inserted by Act of 15 May 2024 art. 150): removals chain-liability definitions","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de be"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-941cdaff49f9648ee7c2d504","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-cc2aaaa9cb0b0ab4a6440998","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren."}],"actor":{"text":"Principals, contractors, intermediate contractors and subcontractors in the removals sector, for section 1/2 of chapter VI/1 of the Act of 12 April 1965. A principal is anyone who orders a contractor to carry out work, or have it carried out, for payment (art. 35/6/6, § 1, 2°), so a construction company that orders removals work is itself a principal.","evidenceIds":["e1","e2"]},"action":{"text":"Defines principal, intermediate contractor (each subcontractor relative to the next), notified employer (the employer named in the art. 49/4 Social Penal Code notice) and wage owed (unpaid wage, excluding termination indemnities).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The section does not apply to a principal who is a natural person and has the removals work done exclusively for private purposes (art. 35/6/8, § 7).","evidenceIds":["e11"]}],"timing":[{"text":"Entry into force: art. 150 of the Act of 15 May 2024, which inserts art. 35/6/6 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/6 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that orders such removals work for payment, which is then the principal, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/6 in the archived Wage Protection Act matches. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e5","e10"],"note":"Art. 35/6/6 of the Wage Protection Act of 12 April 1965 was inserted by art. 150 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. Art. 49/4 of the Social Penal Code, which the definition of notified employer uses, has the same start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de295ba2-36d2-4202-ab97-a43c50bc7f52

- inputSha256: `da0b95a31a75d2ad3bd0205dc79fe6e20edc10570a9e050df03c8def841a3547`
- dependencyDigests: `{"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1": "519aa0704316309fddef0f1e5f9c4edba27c5c8ca49fd7cb3d6f7331bb46388e"}`
- passages: subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (cited), subcontracting-act-2024-05-15/p-3d8208a517e8d0226602b717 (cited), subcontracting-act-2024-05-15/p-159be62291c5d2c48b943b8f (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (context), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (cited), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de295ba2-36d2-4202-ab97-a43c50bc7f52","kind":"financial","title":"Wage Protection Act art. 35/6/8 §§ 1-2: principal's joint wage liability and 65%/50% invoice withholding for listed removals contractor","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"zijn ingevoerd in de databank bedoeld in artikel 35/15"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning."},{"id":"e15","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e17","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-941cdaff49f9648ee7c2d504","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"}],"actor":{"text":"Principal (opdrachtgever) that directly or indirectly engages a removals contractor or subcontractor whose identification data are in the wage-debt database (art. 35/15). A principal is anyone who orders a contractor to carry out work, or have it carried out, for payment (art. 35/6/6, § 1, 2°), so a construction company that orders removals work is itself a principal.","evidenceIds":["e1","e2","e18"]},"action":{"text":"Is jointly liable for wages owed to that contractor's or subcontractor's workers for work done for it; where its own direct contractor is listed, must withhold a share of existing unpaid and future invoices for work after the start and pay it to the Fund for closed enterprises (FSO).","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Listing before the start of the work: liability covers all work since the start; listing after the start: liability runs from the date of the art. 49/4 Social Penal Code notice (§ 2).","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having removals done exclusively for private purposes (§ 7).","evidenceIds":["e7"]}],"timing":[{"text":"Entry into force: art. 152 of the Act of 15 May 2024, which inserts art. 35/6/8 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/8 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The 50% branch requires a withholding obligation for social debts 'in de zin van artikel 30quinquies van de wet van 27 juni 1969', as both indents of § 1, second paragraph, state expressly; the 65% branch applies where no such obligation exists. Art. 30quinquies (whose § 5 imposes the removals withholding obligation) is inserted by art. 201 in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Until art. 30quinquies is in force, no withholding obligation in the sense of that article can exist, so only the 65% rate can apply; a withholding obligation under another provision, such as art. 30bis, does not meet the condition of the 50% branch.","evidenceIds":["e3","e4","e13","e14"]},{"text":"From 1 January 2027 at the latest (the default under D-047877e9) the 50% rate can apply. Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts. Read that way no art. 30quinquies withholding obligation would arise and the rate would stay 65%. The notice does not name the joint liability for wages or the withholding of art. 35/6/8 itself, cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. The default stays the legal instrument's value; the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e4","e13","e15","e16","e17"]}],"quantities":[{"text":"Withhold 65% of the invoice amount where no withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 exists, or 50% where one does; until art. 30quinquies is in force (1 January 2027 at the latest) only 65% can apply (see timing, also for the RSZ suspension notice).","evidenceIds":["e3","e4","e13"]}],"limitations":["The percentages apply 'ten aanzien van de onderaannemer' in the text even for the direct contractor case; wording read as printed. Royal decrees on transfer method, imputation and refund were not found in the archive (see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that orders such removals work for payment, which is then the principal, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/8 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the royal decrees on the transfer of the withheld sums, their imputation and refund under art. 35/6/8, if any exist. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","LR5 improvement 2026-12-11: added a timing claim and a DEPENDS_ON link to lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1: the 50% branch presupposes the art. 30quinquies § 5 withholding obligation, in force at the latest on 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Both indents of art. 35/6/8 § 1, second paragraph, name the withholding obligation expressly as one for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 (corrected on 11 December 2026, see the next note). Other claims unchanged.","LR5 improvement 2026-12-11 (second pass): the earlier note wrongly said that art. 35/6/8 does not name art. 30quinquies and left open whether an art. 30bis obligation could meet the condition. Both the 65% and the 50% indents of § 1, second paragraph (passage p-54e582109b981e4c1ed91ad2, identical in the consolidated Wage Protection Act, passage p-a5fba820a0b29a2be5a4385d) read 'voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969'. Quotes e3 and e4 now include these words; the timing claim and the quantity now state that only an art. 30quinquies obligation leads to the 50% rate, that an art. 30bis obligation does not, and that until art. 30quinquies is in force (at the latest 1 January 2027, art. 204) only the 65% rate can apply. The DEPENDS_ON note is aligned. Other claims unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1","evidenceIds":["e4","e14"],"note":"Both indents of art. 35/6/8 § 1, second paragraph, refer to a withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969; the 50% rate therefore needs that obligation (for removals, art. 30quinquies § 5), whose entry into force and release effect are recorded in the target."}]}
```

## lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd

- inputSha256: `4ebe597ce254c7b4bfa741cd962f0deaa9cb6690adb6a84336865b77abde42eb`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-e526e8d563d670738f83f3db (context), subcontracting-act-2024-05-15/p-f6a17ef20d0e4fb1134f48de (cited), subcontracting-act-2024-05-15/p-009024116de38904bb74d406 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-27e24f991207596e4456d2af (context), wage-protection-act-1965/p-a1ca2951e549d4573a3eef74 (cited), wage-protection-act-1965/p-ad6a99e196695e2692ab37d4 (context), social-penal-code-2010/p-a0fd7920450c2c9776a6e431 (context), social-penal-code-2010/p-cc2aaaa9cb0b0ab4a6440998 (cited), social-penal-code-2010/p-bb0677ef650701806fbc4fc4 (context), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (context), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (cited), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd","kind":"obligation","title":"Wage Protection Act art. 35/6/12: posting the art. 49/4 notice at the workplace (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-f6a17ef20d0e4fb1134f48de","quote":"De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-f6a17ef20d0e4fb1134f48de","quote":"hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e4","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-a1ca2951e549d4573a3eef74","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 156, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cc2aaaa9cb0b0ab4a6440998","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-a5fba820a0b29a2be5a4385d","quote":"De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-a5fba820a0b29a2be5a4385d","quote":"De aannemer en de intermediaire aannemer die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doen op een onderaannemer waarvan de identificatiegegevens"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-941cdaff49f9648ee7c2d504","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren."}],"actor":{"text":"The notified employer; subsidiarily the jointly liable persons of art. 35/6/8: the principal, the contractor and the intermediate contractor that engage, directly or indirectly, a removals contractor or subcontractor listed in the wage-debt database. A principal is anyone who orders a contractor to carry out work, or have it carried out, for payment (art. 35/6/6, § 1, 2°), so a construction company that orders removals work is itself a principal.","evidenceIds":["e1","e2","e9","e10","e11"]},"action":{"text":"Post a copy of the written art. 49/4 Social Penal Code notice at the place(s) referred to in art. 49/4, second paragraph, 4°; jointly liable persons must post it if the notified employer has not.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The section does not apply to a principal who is a natural person and has the removals work done exclusively for private purposes (art. 35/6/8, § 7).","evidenceIds":["e12"]}],"timing":[{"text":"Entry into force: art. 156 of the Act of 15 May 2024, which inserts art. 35/6/12 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/12 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e3","e4","e5","e6","e7"]}],"limitations":["Art. 49/4 Social Penal Code (inserted by art. 166) is in the archived consolidated code (social-penal-code-2010) and was read in full on 9 December 2026 (see the follow-up below).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that orders such removals work for payment: as principal it can be jointly liable and must then post the notice if the notified employer has not, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: the consolidated Social Penal Code is archived as `social-penal-code-2010` and art. 49/4 was read now; art. 35/6/12 was also checked in the consolidated `wage-protection-act-1965`. Art. 49/4: social inspectors notify in writing the jointly liable persons of art. 35/6/8 that their contractor's or the next subcontractor's identification data were entered in the database of art. 35/15; the notice states the employer's identification data, the date of entry, the identity and address of the recipients and, in 4°, the place or places where the removals work is carried out by that employer's workers for the jointly liable persons; a copy goes to the employer concerned; FOD WASO keeps the data while the employer is in the database and at most five years from the notice. Both articles carry the Justel footnote 'Inwerkingtreding : 01-07-2025'.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/12 in the archived Wage Protection Act matches. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e7","e3","e8"],"note":"Art. 35/6/12 of the Wage Protection Act of 12 April 1965 was inserted by art. 156 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. Art. 49/4 of the Social Penal Code, which governs the notice, has the same start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-94235bf4282dcf0d15e378cb (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-6. In de betrokken onderneming of inrichting worden alle in artikel X.5-1 bedoelde werkneemsters ingelicht over de resultaten van de risicoanalyse en over al de te nemen algemene maatregelen bedoeld in artikel 41 van de arbeidswet van 16 maart 1971.
```

### wellbeing-at-work-code-2017 p-b93863a4c6610e11b24b0bfb (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-7.Wanneer er met toepassing van artikel 41 van de arbeidswet van 16 maart 1971 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de risicoanalyse, ��n van de maatregelen bedoeld in artikel 42, � 1 van dezelfde wet en aangepast aan het geval van de betrokken werkneemster.
E�n van die maatregelen moet onmiddellijk worden toegepast indien :
1� de zwangere werkneemster een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling A bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt;
2� de werkneemster die borstvoeding geeft een activiteit verricht waarbij zij volgens de risicoanalyse het risico loopt van blootstelling aan de in bijlage X.5-2, afdeling B bedoelde agentia of arbeidsomstandigheden die [1 het welzijn]1 van de werkneemster of haar kind in gevaar brengt.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e53b2216b60bd7b29b66a89a (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-8.De werkgever brengt de [1 preventieadviseur-arbeidsarts]1 onverwijld op de hoogte van de toestand van de werkneemster, zodra hij ervan in kennis is gesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd4276514c0e53ab906bef52 (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-9.De werkneemster op wie ��n van de bepalingen van de artikelen 42 tot 43bis van de arbeidswet van 16 maart 1971 wordt toegepast, wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4.
De werkneemster die met toepassing van artikel 43, � 1, eerste lid, 2� van de arbeidswet van 16 maart 1971 verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1 die in het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9280169f87544978bea6bd0a (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.5-10. Het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid bedoeld in de artikelen 42, � 1, eerste lid, 3� en 43, � 1, tweede lid, 2� van de arbeidswet van 16 maart 1971.
TITEL 6. [1 - Dienstboden en huispersoneel]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
HOOFDSTUK I [1 - Toepassingsgebied en definities]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-93b29b1ac408c019e32cf90d (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. X.6-1. [1 Deze titel is van toepassing op de werkgevers die dienstboden of huispersoneel tewerkstellen en op de dienstboden en dit huispersoneel.]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (context by lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### wage-protection-act-1965 p-6ed197da2adc8ccb9e20bcd7 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 26. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
HOOFDSTUK VI. - Procedure betreffende de overdracht van het loon.
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 28bis.<Ingevoegd bij KB 2004-12-27/41, art. 6; Inwerkingtreding : onbepaald > De aanzegging bedoeld in artikel 28, 1°, bevat, op straffe van nietigheid, het aangifteformulier voor kind ten laste, waarvan het model bepaald is door de Minister van Justitie.
```

### wage-protection-act-1965 p-fa4067b01e59c94cc7e9b746 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 29.Binnen tien dagen na de verzending van de in artikel 28, 1°, bedoelde kennisgeving kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar.
(...) <W 2006-07-20/39, art. 21, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen.
In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31.
```

### wage-protection-act-1965 p-888f8acfb006f03cc2aff938 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 30.[1 § 1. Op straffe van nietigheid geschieden alle in de artikelen 28, 1°, en 29 bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot, waarvan de kosten ten laste blijven van degene die ze gemaakt heeft.
Op straffe van nietigheid geschieden alle in de artikelen 28, 2° en 3°, bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot of door middel van een procedure waarbij een informaticatechniek gebruikt wordt waarvan de kosten ten laste blijven van degene die ze gemaakt heeft. Ongeacht de verzendingsmethode van de kennisgevingen bevatten deze dezelfde informatie.
§ 2. Er moet een voorafgaand akkoord tussen de afzender en de ontvanger van de kennisgevingen bestaan opdat een informaticatechniek kan gebruikt worden.
Wanneer een openbare instelling van sociale zekerheid als gecedeerde schuldenaar optreedt en een informaticatechniek gebruikt wordt, is de uitwisseling van persoonsgegevens tussen de afzender en de ontvanger onderworpen aan de voorafgaande machtiging van het sectoraal comité van de sociale zekerheid en van de gezondheid, dat erop toeziet dat de oorsprong en de integriteit van de aldus uitgewisselde persoonsgegevens met afdoende waarborgen inzake de bescherming van de persoonlijke levenssfeer en de informatieveiligheid worden vastgesteld.
Wanneer andere overheidsinstellingen of ondernemingen uit de private sector als gecedeerde schuldenaar optreden, worden de nadere regels van de "procedure waarbij een informaticatechniek wordt gebruikt" voorafgaandelijk door de Koning, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, vastgesteld en moet de gebruikte informaticatechniek de oorsprong en de integriteit van de kennisgeving door middel van aangepaste beveiligingstechnieken verzekeren. Die techniek moet eveneens de identificatie verzekeren van de natuurlijke persoon die verantwoordelijk is voor de verzending. Ze moet er tenslotte voor zorgen dat de datum en het uur van de verzending bepaald worden en dat de verzending met een ontvangstbevestiging wordt voltooid.
De "procedure waarbij een informaticatechniek wordt gebruikt" kan pas in werking treden wanneer:
- ofwel de nodige machtiging van het sectoraal comité van de sociale zekerheid en van de gezondheid is verkregen, wat de openbare instellingen van sociale zekerheid betreft die als gecedeerde schuldenaars optreden;
- ofwel wanneer het hoger bedoeld koninklijk besluit [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 in werking is getreden, wat andere overheidsinstellingen of ondernemingen uit de private sector betreft die als gecedeerde schuldenaars optreden.
§ 3. Met als enig doel de in dit artikel vermelde bepalingen uit te voeren, wordt de schuldenaar-overdrager geïdentificeerd door het identificatienummer van het Rijksregister of, bij gebrek daaraan, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid als bedoeld in artikel 8, § 1, 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de Sociale Zekerheid.]1
----------
(1)<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>
(2)<W 2022-12-26/33, art. 5, 035; Inwerkingtreding : 25-02-2023>
```

### wage-protection-act-1965 p-703d214a04f4b17b473f04c5 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 31. In geval van verzet roept de overnemer de overdrager bij aangetekende brief, toegezonden door een deurwaarder, voor de vrederechter van het kanton van de woonplaats van de overdrager, ten einde de overdracht te horen bekrachtigen.
De vrederechter beslist in laatste aanleg, ongeacht het bedrag van de overdracht. Bij bekrachtiging kan de overdracht door de gecedeerde schuldenaar worden uitgevoerd op eenvoudige kennisgeving die hem door de griffier wordt gedaan binnen vijf dagen te rekenen van het vonnis.
```

### wage-protection-act-1965 p-1251dd991f9396df77d8b6ff (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 31bis.<W 2006-07-20/39, art. 22, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De overdrager die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de overgedragen schuldenaar en, in afschrift, aan de overnemer of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater van het Gerechtelijk Wetboek, en de overdrager op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de overnemer of de overdrager aan de vrederechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De overnemer en de overdrager worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, behalve in geval van verzet van de overdrager op grond van artikel 29, derde lid, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de overdrager en de overnemer loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de overnemer, van de overdrager en van de overgedragen schuldenaar.
Indien de vermeerdering niet werd toegepast door de overgedragen schuldenaar zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze, voor zover hij beschikt over een termijn van tien werkdagen vóór de gewone datum van betaling.
Indien de vermeerdering werd toegepast door de overgedragen schuldenaar en in zijn handen onbeschikbaar werd gemaakt overeenkomstig het tweede lid, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval aan de overdrager of aan de overnemer gestort.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast in overeenstemming met de paragrafen 2 en 3.
Indien de overdrager onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig de derde paragraaf van dit artikel, zonder enige beperking gere-integreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### wage-protection-act-1965 p-e754293551c4721f3e247df9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 33. Wanneer de dienstbetrekking van de overdrager eindigt voordat de inhoudingen het bedrag van de overdracht hebben bereikt of wanneer het bedrag van de overdracht is bereikt, bezorgt de gecedeerde schuldenaar een staat van de periodieke inhoudingen en het totale bedrag aan de overdrager.
```

### wage-protection-act-1965 p-b09b01a7dbd107609bf7238d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 34.<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> Onverminderd het tweede lid en artikel 34bis, is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld.
Op straffe van procedurele nietigheid van de overdracht vermeldt de authentieke akte dat de overdrager door de notaris in kennis is gesteld van het vermeerderingsmechanisme voor kind ten laste en dat hij bevestigt van deze laatste het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie te hebben ontvangen.
```

### wage-protection-act-1965 p-9dd0517f45301911b01584a9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 34bis.<Ingevoegd bij W 2006-07-20/39, art. 24; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De overdrager die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de overgedragen schuldenaar en, in afschrift, aan de overnemer of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater van het Gerechtelijk Wetboek, en de overdrager op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de overnemer of de overdrager aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De overnemer en de overdrager worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de overdrager en de overnemer loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de overnemer, van de overdrager en van de overgedragen schuldenaar.
Indien de vermeerdering niet werd toegepast door de overgedragen schuldenaar, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze, voor zover hij beschikt over een termijn van tien werkdagen vóór de gewone datum van betaling.
Indien de vermeerdering werd toegepast door de overgedragen schuldenaar en in zijn handen onbeschikbaar werd gemaakt in overeenstemming met het tweede lid, wordt het bedrag van de onbeschikbaar gemaakte vermeerdering al naargelang het geval aan de overdrager of aan de overnemer gestort.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast in overeenstemming met de paragrafen 2 en 3 van dit artikel.
Indien de overdrager onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig de derde paragraaf, zonder enige beperking gere-integreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-ea6425a92b9d4a2cb480f259 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
```

### economic-law-code-2013 p-d05ad117aced2a9a4cbf50f9 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.2.[1 � 1. [5 [6 Titels 3, 5, 6 en 7 van dit boek]6 zijn van toepassing op betalingstransacties in de valuta van een lidstaat waarbij zowel de betalingsdienstaanbieder van de betaler als de betalingsdienstaanbieder van de begunstigde allebei in een lidstaat zijn gevestigd, of waarbij de enige bij de betalingstransactie betrokken betalingsdienstaanbieder zich in een lidstaat bevindt.
Hoofdstuk 2. van titel 3 van dit boek, met uitzondering van de artikelen VII.15, � 1, 2�, VII.22, 2�, e), en VII.26, 1�, en de hoofdstukken 3 tot 6 van titel 3, met uitzondering van de artikelen VII.51 tot VII.55, zijn, met betrekking tot de delen van de betalingstransactie die binnen een lidstaat worden uitgevoerd, van toepassing op betalingstransacties in valuta's van niet-lidstaten waarbij zowel de betalingsdienstaanbieder van de betaler als de betalingsdienstaanbieder van de begunstigde allebei in een lidstaat zijn gevestigd, of waarbij de enige bij de betalingstransactie betrokken betalingsdienstaanbieder zich in een lidstaat bevindt.
Hoofdstuk 2. van titel 3 van dit boek, met uitzondering van de artikelen VII.15, � 1, 2� ), VII.22, 2�, e), VII.22, 5�, g), en VII.26, 1�, en het hoofdstuk 3 van titel 3 van dit boek, met uitzondering van de artikelen VII.30, �� 2 en 4, VII.46, VII.47, VII.51, VII.53, � 1, [7 ...]7 VII.55/3 en VII.55/8, zijn van toepassing op betalingstransacties in alle valuta waarbij slechts een van de betalingsdienstaanbieders zich in een lidstaat bevindt, met betrekking tot de delen van de betalingstransactie die binnen een lidstaat worden uitgevoerd.
De hoofdstukken 2 tot 6 van titel 3 van dit boek, met uitzondering van de artikelen VII.8, VII.15, VII.18, VII.22, VII.36, VII.38 en VII.55/10, zijn niet van toepassing op de aanbieders van rekeninginformatiediensten.
Hoofdstuk 9/1. van titel 3 van dit boek, is, met uitzondering van artikel VII.62/3, van toepassing indien de overdragende en de ontvangende betalingsdienstaanbieder in Belgi� gevestigd zijn. Het artikel VII.62/3 is alleen van toepassing wanneer de overdragende betalingsdienstaanbieder in Belgi� is gevestigd.
Behoudens andersluidende bepalingen is dit boek van toepassing op de betalingsdiensten, als vermeld in � 1, uitgevoerd in euro of in de valuta van een lidstaat buiten de eurozone. De artikelen VII.4/1 tot VII.4/4, VII.43, VII.44 en VII.62/1 tot VII.62/7 van dit boek zijn evenwel van toepassing op de betalingsdiensten ongeacht de gehanteerde valuta.
De hoofdstukken 1/1 en 9/1 van titel 3 van dit boek zijn van toepassing op:
1� betaalrekeningen waarmee consumenten ten minste geldmiddelen op een betaalrekening kunnen plaatsen, contanten van een betaalrekening kunnen opnemen, en betalingstransacties, met inbegrip van overschrijvingen van en naar derden, kunnen ontvangen en uitvoeren;
2� vooraf betaalde kaarten.
De Koning kan, rekening houdende met de aard en beschikbaarheid van de aangeboden betalingsdiensten, vooraf betaalde instrumenten uitsluiten van alle of sommige bepalingen van de hoofdstukken 1/1 en 9/1 van titel 3.
Dit boek is ook van toepassing op de uitgifte en terugbetaalbaarheid van elektronisch geld door uitgevers van elektronisch geld.
De bepalingen van boek VII, titel 3, hoofdstuk 11, regelen een aangelegenheid als bedoeld in artikel 1 van verordening (EU) nr. 2015/751.]5
� 2. [6 Titels 4 tot 6 en 7 van dit boek]6 zijn van toepassing op de kredietovereenkomsten gesloten met een consument die [8 op de datum van het sluiten van de kredietovereenkomst]8 in Belgi� zijn gewone verblijfplaats heeft, op voorwaarde dat
1� de kredietgever zijn commerci�le of beroepsactiviteiten ontplooit in Belgi�, of
2� dergelijke activiteiten met ongeacht welke middelen richt op Belgi� of op verscheidene landen, met inbegrip van Belgi�, en de overeenkomst onder die activiteiten valt.
Hoofdstuk 1 van titel 4 is enkel van toepassing op het consumentenkrediet.
Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet.
Hoofdstuk 2 van titel 5 is enkel van toepassing op het consumentenkrediet.
Hoofdstuk 3 van titel 5 is enkel van toepassing op het hypothecair krediet.
[8 � 2/1. De artikelen VII.148, � 1, eerste lid, 2� en 3�, tweede lid, en �� 2 en 3, VII.149, � 2, en VII.150 tot VII.155, zijn van toepassing op kredietovereenkomsten waarbij geen enkele van de betrokken consumenten zijn gewone verblijfplaats in Belgi� heeft op de datum van het sluiten van de kredietovereenkomst, met een kredietgever die zijn beroepsactiviteit uitoefent in Belgi�, of dergelijke activiteiten met ongeacht welke middelen richt op Belgi� of op verscheidene landen, met inbegrip van Belgi�, en de overeenkomst onder die activiteiten valt.]8
```

### economic-law-code-2013 p-fe15cea126f232f9e1b5f95e (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
� 3. Niettegenstaande de bepalingen van �� 1 en 2 kunnen partijen, overeenkomstig artikel 3 van Verordening (EG) nr. 593/2008 van het Europees Parlement en de Raad van 17 juni 2008 inzake het recht dat van toepassing is op verbintenissen uit overeenkomst (Rome I), het recht kiezen dat van toepassing is op een overeenkomst die voldoet aan de voorwaarden van artikel 6, lid 1 van deze Verordening. Deze keuze mag er evenwel niet toe leiden dat de consument de bescherming verliest welke hij geniet op grond van bepalingen waarvan niet bij overeenkomst kan worden afgeweken volgens de toepasselijke Belgische regelgeving bij gebreke van rechtskeuze.
� 4. Onverminderd de bepalingen van de [5 artikelen VII.5, VII.29]5 en VII. 194 tot VII. 208, is elk met de bepalingen van dit boek en van zijn uitvoeringsbesluiten strijdig beding verboden en nietig van rechtswege voor zover het ertoe strekt de rechten van de consument of van de betalingsdienstgebruiker in te perken of zijn verplichtingen te verzwaren.
Onverminderd de bepalingen [5 van artikel VII.29]5 zijn elk van de bedingen en voorwaarden of de combinaties van bedingen en voorwaarden verboden en nietig van rechtswege voor zover die ertoe strekken de bewijslast voor de naleving van alle of een deel van de in dit boek bedoelde verplichtingen die rusten op de betalingsdienstaanbieder, de kredietgever of de kredietbemiddelaar, op de betalingsdienstgebruiker of de consument te leggen. [9 Het komt aan de kredietgever toe het bewijs te leveren aan de consument dat hij heeft voldaan aan de verplichtingen, bedoeld in titel 4, hoofdstuk 1 en hoofdstuk 2 van dit boek. De kredietgever houdt de relevante bewijsstukken ter beschikking van de toezichthoudende autoriteit.]9]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
(2)<W 2016-06-29/01, art. 10, 036; Inwerkingtreding : 16-07-2016>
(3)<W 2017-04-18/03, art. 7, 046; Inwerkingtreding : 04-05-2017>
(4)<W 2017-12-22/14, art. 4, 057; Inwerkingtreding : 01-02-2018>
(5)<W 2018-07-19/09, art. 4, 063; Inwerkingtreding : 09-08-2018>
(6)<W 2018-04-15/14, art. 98, 059; Inwerkingtreding : 01-11-2018>
(7)<W 2022-09-25/14, art. 11, 120; Inwerkingtreding : 26-01-2023>
(8)<W 2023-07-31/04, art. 2, 130; Inwerkingtreding : 01-01-2024>
(9)<W 2026-07-20/06, art. 4, 149; Inwerkingtreding : 20-11-2026>
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### wage-protection-act-1965 p-a4f71a00949df3e8773d7344 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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
Dossiernummer : 1965041204
Naar boven
Naar boven
```

### wage-protection-act-1965 p-3bcb2e46fb15c55c31980f3d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Titel
1965041207
12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers. (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 14-04-2026)
Publicatie: 30 april 1965
Nummer: 1965041207
bladzijde: 4710
Dossiernummer: 1965-04-12/04
Inwerkingtreding : 1 augustus 1965
36 gearchiveerde versies
35 uitvoeringbesluiten
```

### wage-protection-act-1965 p-fc55ceb9bf0a226d98a5a442 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Inhoudstafel
HOOFDSTUK I. _ Werkingssfeer
```

### economic-law-code-2013 p-58e4bcff87d3125e364f9e8a (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.3.[1 � 1. [7 Titels 1 tot 7 van dit boek zijn niet van toepassing op :]7
1� betalingstransacties die uitsluitend in contanten, rechtstreeks door de betaler aan de begunstigde worden verricht, zonder enige tussenkomst;
2� betalingstransacties die door de betaler aan de begunstigde worden uitgevoerd via een handelsagent [5 middels een overeenkomst]5 die gemachtigd is om voor rekening van [5 alleen]5 de betaler of [5 alleen]5 de begunstigde de verkoop of aankoop van goederen of diensten tot stand te brengen of te sluiten;
3� beroepsmatig fysiek transport van bankbiljetten en muntstukken, inclusief ophaling, verwerking en levering;
4� betalingstransacties die bestaan in de niet-beroepsmatige ophaling en levering van contanten in het kader van een activiteit zonder winstoogmerk of voor liefdadigheidsdoeleinden;
5� diensten waarbij contanten door de begunstigde aan de betaler worden verstrekt [5 in het kader van]5 een betalingstransactie op uitdrukkelijk verzoek van de betalingsdienstgebruiker vlak voor de uitvoering van een betalingstransactie in de vorm van een betaling voor de aankoop van goederen of diensten;
6� [5 contante valutawisseltransacties]5 waarbij de geldmiddelen niet op een betaalrekening worden aangehouden;
7� betalingstransacties die zijn gebaseerd op een van de volgende documenten die door een betalingsdienstaanbieder zijn uitgegeven met de bedoeling geldmiddelen beschikbaar te stellen aan de begunstigde :
a) [7 onverminderd artikelen VII.88, VII.90, VII.147/1, VII.147/3, VII.205 en VII.214/5 een papieren cheque zoals bedoeld in titel 6/1 of een soortgelijke papieren cheque zoals de postcheque, een circulaire cheque of een cheque die valt onder het recht van een Staat die geen partij is bij het verdrag van Gen�ve van 19 maart 1931 houdende een eenvormige wet op de cheques of elke andere cheque;]7
b) [7 onverminderd artikelen VII.147/1, VII.205 en VII.214/5, een wisselbrief of een orderbriefje op papier zoals bedoeld in titel 6/1, of een met die documenten vergelijkbare wissel op papier die valt onder het recht van een Staat die geen partij is bij het verdrag van Gen�ve van 7 juni 1930 houdende een eenvormige wet op de wisselbrieven en orderbriefjes;]7
c) een papieren tegoedbon waaronder een papieren dienstencheque zoals bedoeld in artikel 2, 1�, van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, en papieren maaltijdcheques;
d) een papieren reischeque;
e) [11 ...]11
8� betalingstransacties die worden uitgevoerd binnen een betalings- of een effectenafwikkelingssysteem of tussen afwikkelingsagenten, centrale tegenpartijen, verrekenkamers en/of centrale banken en andere deelnemers van het systeem, en betalingsdienstaanbieders, onverminderd het bepaalde [5 bij artikel 154 van de wet van 11 maart 2018]5;
9� betalingstransacties in verband met dienstverlening op effecten, met inbegrip van uitkeringen van dividend, inkomsten en dergelijke, en aflossing en verkoop, uitgevoerd door personen als bedoeld onder 8� of door beleggingsondernemingen, kredietinstellingen, instellingen voor collectieve belegging of vermogensbeheerders die beleggingsdiensten aanbieden, alsmede andere instellingen aan welke bewaarneming van financi�le instrumenten is toegestaan;
10� door technische dienstverleners verrichte diensten die de aanbieding van betalingsdiensten ondersteunen zonder dat de betrokken dienstverleners op enig moment in het bezit komen van de over te maken geldmiddelen, met inbegrip van verwerking en opslag van gegevens, diensten ter bescherming van het vertrouwen en het priv�leven, authentificatie van gegevens en entiteiten, aanbieding van informatietechnologie (IT)- en communicatienetwerken, alsook aanbieding en onderhoud van voor betalingsdiensten gebruikte automaten en instrumenten [5 met uitzondering van betalingsinitiatiediensten en rekeninginformatiediensten]5;
11� [5 op specifieke betaalinstrumenten gebaseerde diensten met beperkte gebruiksmogelijkheden, die aan een van de volgende voorwaarden voldoen:
a) instrumenten waarmee de houder alleen in de bedrijfsgebouwen van de uitgever ervan of binnen een beperkt netwerk van dienstaanbieders die een directe handelsovereenkomst met een professionele uitgever hebben, goederen of diensten kan aanschaffen;
b) instrumenten waarmee alleen goederen of diensten uit een zeer beperkt gamma kunnen worden aangeschaft;
c) uitsluitend in Belgi� geldende instrumenten aangeboden op verzoek van een onderneming of een publiekrechtelijke entiteit, waarvoor een nationale of regionale overheidsinstantie in Belgi� specifieke regels met sociale of fiscale doeleinden heeft vastgesteld, en waarmee specifieke goederen of diensten kunnen worden aangeschaft bij leveranciers die een handelsovereenkomst met de uitgever hebben;]5
```

### rsz-withholding-overview p-4510cd41d374c3d56a5f88c7 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Sociaal luik
Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht.
Hoofdelijke aansprakelijkheid
De opdrachtgever die voor de bedoelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de bedoelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of van de aannemer is echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief btw. Deze is bovendien beperkt tot 65 % van de totale prijs van de werken exclusief btw wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402, § 4 van het Wetboek van de inkomstenbelastingen 1992 toegepast is in hoofde van dezelfde opdrachtgever of aannemer.
```

### rsz-withholding-overview p-69258e4b53712e762acc1313 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Fiscaal luik
administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;
hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant.
Voor meer informatie: MyMinfin Nieuw venster (pagina 'Interactieve diensten').
```

### rsz-withholding-overview p-1142618fc5f8ec7f8ab0642e (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Contact
Heeft u verder nog vragen inzake de inhouding op factuur, dan kan u de FAQ op deze website raadplegen of contact opnemen met de verschillende organisaties. U vindt hun contactgegevens hieronder.
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### income-tax-code-art-393 p-b55a2e2c2d639a2d1ab69421 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De ambtenaren van de administratie van de Federale Overheidsdienst Financiën belast met de vestiging van de inkomstenbelastingen gaan na of de inhoudings- en stortingsplicht bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen wordt nageleefd door de opdrachtgever en de aannemer.
```

### income-tax-code-art-393 p-356c3025394cc8e9456234bb (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder.
De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd.
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-c321c4a3656fc2aa98f03ac8 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### income-tax-decree-art-210 p-5517aa0011f42106a332a01e (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Art. 210 treedt in werking op 01.01.2020 (art. 38 en 44, KB 09.12.2019 - B.S. 16.12.2019; Numac: 2019042701​)
Wanneer de in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen opgelegde storting niet is verricht, wordt de in artikel 393 van het Wetboek van de inkomstenbelastingen 1992 bedoelde administratieve boete, voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had, en dat die aannemer op het ogenblik van de vaststelling van de overtreding:
1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;
2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd.​
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### subcontracting-act-2024-05-15 p-995d9c210ad6d865ec04df83 (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 201. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 30quinquies ingevoegd, luidende:
"Art. 30quinquies. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### subcontracting-act-2024-05-15 p-3474fdf43876c74eaf8a053b (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-1740c7a92813cfe8a93dec38 (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-43826326-b270-4e54-a22a-4af35ab12520, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-43826326-b270-4e54-a22a-4af35ab12520, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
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

### social-security-act-1969-fr p-7677ad5d50d6f6ce928fb75b (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38)

```text
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.
§ 7. Les associés d'une société simple momentanée, d'une société interne ou d'une société simple sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société simple est redevable en exécution de cet article.
§ 8. Pour les activités visées au § 1er, 1°, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, à l'Office national précité, à l'aide de l'application disponible sur le site portail de la sécurité sociale toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. Les données en question sont enregistrées dans une base de données.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité.
L'Office national de sécurité sociale est le responsable du traitement visé à l'article 4, 7), du règlement 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données et abrogeant la directive 95/46/CE (règlement général sur la protection des données) s'agissant du traitement des données identifiées aux alinéas 6 et 7 du présent article pour les finalités identifiées à l'alinéa 8 du présent article.
Les données relatives au donneur d'ordre sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse;
Les données relatives au lieu de travail sont:
- l'adresse du lieu de déménagement ou ses coordonnées GPS;
- l'adresse d'emménagement ou d'entreposage, à défaut ses coordonnées GPS.
Les données relatives aux sous-traitants sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse de celui-ci.
L'enregistrement des données visées au présent paragraphe, a pour finalité d'améliorer la sécurité des personnes physiques, de lutter contre le recours au travail non déclaré et la fraude sociale et de permettre l'application correcte de la responsabilité solidaire et des retenues sur factures visées aux paragraphes 2 à 6 du présent article ainsi que de l'enregistrement des présences.
```

### social-security-act-1969-fr p-ed06699d7ae481a01cdfcdba (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38)

```text
Au regard des finalités visées à l'alinéa 8, les données à caractère personnel, visées au présent paragraphe, ne sont pas conservées plus longtemps que nécessaire, avec une durée maximale de conservation ne pouvant excéder un an après la prescription de toutes les actions qui relèvent de la compétence du responsable du traitement et, le cas échéant, le paiement intégral de tous les montants y liés.
Sans préjudice de l'application de l'article 14 de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-Carrefour de la Sécurité sociale, les inspecteurs sociaux et les institutions de sécurité sociale peuvent, moyennant une délibération préalable de la chambre sécurité sociale et santé du comité de sécurité de l'information, visée à l'article 41 de la loi précitée, consulter les données reprises dans le système d'enregistrement, les échanger entre eux et les utiliser dans le cadre de l'exercice de leurs missions attribuées en vertu de la loi.
Les inspecteurs sociaux peuvent, de leur propre initiative ou sur demande, communiquer les données visées à l'alinéa précédent à des services d'inspection étrangers.
Le Roi détermine, après avis de l'Autorité de protection des données et par arrêté délibéré en Conseil des ministres, les conditions et les modalités selon lesquelles les données propres de chaque personne physique peuvent être consultées et rectifiées dans la base de données par lui-même/celui-ci.
Le Roi peut, après l'avis de l'Autorité de protection des données, déterminer de quelle manière et à quelles conditions l'Office national de la sécurité sociale doit respecter ses obligations d'information conformément au Chapitre 2 de la loi du 30 juillet 2018 relative à la protection des personnes physiques à l'égard des traitements de données à caractère personnel afin que toutes les personnes soient informées lorsque des données les concernant, sont enregistrées ou qu'il est envisagé de les transmettre à des tiers. Les informations fournies précisent l'identité de l'autorité responsable du traitement des données, le type de données traitées et les motifs d'une telle action.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 9. L'entrepreneur qui ne se conforme pas aux obligations du § 8, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 8, alinéa 2, est redevable à l'Office national d'une somme égale à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 10. Le présent article n'est pas applicable au donneur d'ordre-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1.798 du Code Civil.]1
----------
(1)<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>
Section 3. - Surveillance.
```

### social-security-act-1969-fr p-bfb1029941142701b8ffea48 (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38)

```text
Art. 31.[1 Les infractions aux dispositions de la présente loi et de ses arrêtés d'exécution sont recherchées, constatées et sanctionnées conformément au Code pénal social.
Les inspecteurs sociaux disposent des pouvoirs visés aux articles 23 à 39 du Code pénal social lorsqu'ils agissent d'initiative ou sur demande dans le cadre de leur mission d'information, de conseil et de surveillance relative au respect des dispositions de la présente loi et de ses arrêtés d'exécution.]1
----------
(1)<L 2010-06-06/06, art. 52, 041; En vigueur : 01-07-2011>
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (cited by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-177442f5-965f-49d0-8615-f2000ddd5676, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### subcontracting-act-2024-05-15 p-585b03addb79fc83d8697dbf (context by lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 200. In dezelfde afdeling 5, wordt een artikel 137/7 ingevoegd, luidende:
"Art. 137/7. Aanwezigheidsregistratieplicht van de werknemers op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 1 wordt bestraft de werknemer bedoeld in artikel 181 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen die zich, in strijd met artikel 196 van diezelfde wet, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats niet registreert op het ogenblik ze beginnen en eindigen.".
Afdeling 2. - Hoofdelijke aansprakelijkheid voor de sociale bijdragen
```

### rsz-withholding-overview p-f4cb9a08f36715be585e07a5 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Toepassingsgebieden
De reglementering inzake de verplichting tot inhouding op factuur voor sociale en fiscale schulden heeft betrekking op:
werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;
de levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en
werken in de vleessector.
Juridische bronnen:
Art.30bis/ter van de wet van 27 juni 1969;
```

### rsz-withholding-faq-invoice p-7cd56ef9fff3f91ac7a313ec (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676; excerpt; retrieve the complete passage with source.passages)

```text
[... 514 characters before]
g zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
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
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-177442f5-965f-49d0-8615-f2000ddd5676)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### temporary-work-act-1987 p-5e6dd55c3438e9e5ac0e2235 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### nar-cao-108-temporary-work-coordinated p-a18cd34f3949bfd235a7ad80 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 1
```

### nar-cao-108-temporary-work-coordinated p-6bb8afec6307f1b31b379a9b (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende
gevallen:
- vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd;
- tijdelijke vermeerdering van werk;
- uitvoering van een uitzonderlijk werk;
- staking of lock-out bij de gebruiker, bedoeld door de bepalingen van de hoofdstukken II en III van de
wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen
van werknemers ten behoeve van gebruikers.
```

### nar-cao-108-temporary-work-coordinated p-054acb0e74e41511bdc10c13 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Deze overeenkomst regelt de na te leven informatieverstrekking en controle wanneer de activiteit wordt
uitgeoefend in het kader van een overeenkomst voor uitzendarbeid voor de vervanging van een vaste
werknemer, bij tijdelijke vermeerdering van werk, voor de uitvoering van een uitzonderlijk werk of in ge-
val van instroom.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-d781be73cd923d2bff0ec3e9 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen kunnen enkel gebeuren onder de hierna vermelde
voorwaarden en modaliteiten.
De onder artikel 3, § 3 bedoelde vervanging is niet onderworpen aan bepaalde voorwaarden of modaliteiten.
De verlenging met maximum drie maanden is echter onderworpen aan de hierna vermelde voorwaarden en
modaliteiten.
```

### nar-cao-108-temporary-work-coordinated p-15dfbb64c4fc9bdc94e334cb (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de
vervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen
drie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-
districtshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,
de bevoegde mijningenieur op de hoogte brengen.
```

### nar-cao-108-temporary-work-coordinated p-94ecfe6e9944522d82898b76 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de onderneming ressor-
teert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair comité niet werkt,
moet de werkgever vooraf de instemming vragen van de representatieve werknemersorganisaties die in de
Nationale Arbeidsraad vertegenwoordigd zijn.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen zeven dagen die volgen op de aanvraag ervan, kan de werkgever overgaan tot de vervanging van de
werknemer wiens arbeidsovereenkomst werd beëindigd, op voorwaarde dat hij de in § 2 bedoelde ambtenaar
ervan op de hoogte brengt binnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst
van de instemming, hetzij na verloop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op die van de aanvraag, verwittigt de werkgever binnen een termijn
van drie werkdagen de in § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/3. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-b99aed30b8f780e8b9797567 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 4
```

### nar-cao-108-temporary-work-coordinated p-a7a549161fbbfccbd2a30704 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 4. Bij ontstentenis van een vakbondsafvaardiging kan, wanneer de arbeidsovereenkomst beëindigd werd we-
gens het overlijden van de werknemer, wegens akkoord van de partijen om zonder opzeggingstermijn aan de
overeenkomst een einde te maken of wegens het ontslag van een werknemer om dringende reden, de werk-
gever voorlopig overgaan tot de vervanging van de werknemer wiens arbeidsovereenkomst werd beëindigd
gedurende een periode van ten hoogste vijftien dagen, die aanvangt op het ogenblik dat de aanvraag werd
gedaan tot de representatieve werknemersorganisaties waarvan sprake in het eerste lid van de vorige para-
graaf.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij
deze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het
bedrag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd ge-
nomen.
Commentaar
Indien het gaat om de vervanging van een werknemer in een onderneming die ressorteert onder een gemengd pari-
tair comité, spreekt het vanzelf dat de voorafgaande instemming van de representatieve werknemersorganisaties
gevraagd moet worden aan de organisaties van de beroepscategorie waartoe de betrokken werknemer behoort (ar-
beider of bediende).
Afdeling III - Tijdelijke vermeerdering van werk
```

### nar-cao-108-temporary-work-coordinated p-f2eb84e3e94e1cd80644d0d0 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste
en het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-
beid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de
representatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf.
Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-
sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-
nemers wordt gedaan.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij de-
ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-
drag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-
men.
```

### nar-cao-108-temporary-work-coordinated p-d492200b2426ca6cc882ecaa (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 4. In geval van tewerkstelling in het buitenland dient dezelfde procedure te worden gevolgd als voor de te-
werkstelling in het binnenland, met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één
maand, die overschreden mag worden.
Gedurende de periode van tewerkstelling in het buitenland is de tijdelijke werknemer onderworpen aan het
algemeen stelsel van de sociale zekerheid of aan het stelsel van de overzeese sociale zekerheid.
Afdeling IV - Uitvoering van een uitzonderlijk werk
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 7
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 6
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

### sunday-work-distribution-royal-decree-1987-12-03 p-65e47cfa2a861006a01cfa35 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Aanhef
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;
Gelet op het advies van de Nationale Arbeidsraad;
.....
Gelet op de dringende noodzakelijkheid;
Overwegende dat de werkgevers en de werknemers uit de distributiesector onverwijld moeten ingelicht zijn van de bepalingen die de tewerkstelling van werknemers op zondag regelen en dit vooral met het oog op de eindejaarsfeesten;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### sunday-work-distribution-royal-decree-1987-12-03 p-05d1359daafc6e0b4957deeb (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Wijziging(en)
Koninklijk Besluit van 27-11-2007 gepubliceerd op 11-12-2007
Gewijzigd artikel :3
Koninklijk Besluit van 18-05-1989 gepubliceerd op 01-06-1989
Gewijzigd artikel :2
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### subcontracting-act-2024-05-15 p-1ff764d49b8bd4664402c844 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 160. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/14 ingevoegd, luidende:
"Art. 35/14. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;
7° de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben.".
```

### subcontracting-act-2024-05-15 p-4ee3ee9cb436da1745fa55c1 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 161. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/15 ingevoegd, luidende:
"Art. 35/15. § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
```

### subcontracting-act-2024-05-15 p-a98a1dacbdc691482eaab98d (context by lk-43826326-b270-4e54-a22a-4af35ab12520)

```text
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze werkzaamheden, evenals, in voorkomend geval, van elke andere onderaannemer die eventueel vóór haar tussenkomt in de keten van onderaanneming om dezelfde werkzaamheden uit te voeren.
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.".
Afdeling 6. - Wijzigingen van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### wage-protection-act-1965 p-d9e00b7aa8a31f8129089fe7 (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/15. [1 § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze we
[... 179 more characters]
```

### wage-protection-act-1965 p-fb9c11f47c62cace6f69b970 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520)

```text
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>
HOOFDSTUK VII. - Toezicht
```

### wage-protection-act-1965 p-f60d41fe83b190fc6ddd74eb (context by lk-43826326-b270-4e54-a22a-4af35ab12520)

```text
Art. 36. De werkgevers, met uitzondering van de door artikel 1, tweede lid, 2°, bedoelde personen, moeten zich schikken naar de bepalingen van de besluiten genomen ter uitvoering van (het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten). <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
De Koning kan het geheel of een deel van de bepalingen van (het voormelde koninklijk besluit nr 5 van 23 oktober 1978) en van de uitvoeringsbesluiten ervan toepasselijk maken op de door artikel 1, tweede lid, 2°, bedoelde personen. <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### social-security-act-1969-fr p-23e31f71639bc88e6a595464 (context by lk-61327fd3-8758-4ff7-8109-343267a227fe)

```text
Art. 30quater. <L 1990-12-29/30, art. 14, 006; En vigueur : indéterminée > § 1. Sans préjudice des obligations imposées par cette loi a tout employeur, la personne qui, en vue d'échapper à l'assujettissement à la sécurité sociale des travailleurs salariés, a adhéré à tort en qualité d'associé actif d'une société coopérative au statut social des travailleurs indépendants, institué par l'arrêté royal n° 38 du 27 juillet 1967, est solidairement responsable du paiement de la part personnelle dans les cotisations de sécurité sociale augmentée des majorations et des intérêts qui ont trait aux activités exercées par elle durant l'adhésion au statut social précité des travailleurs indépendants.
§ 2. Le Roi peut exclure certaines catégories de personnes du champ d'application du § 1er.
§ 3. Le Roi détermine la date d'entree en vigueur de la présente disposition.
```

### social-security-act-1969-fr p-6cd5947d41e9a1da4ce445b7 (cited by lk-61327fd3-8758-4ff7-8109-343267a227fe)

```text
Art. 30quinquies DROIT FUTUR.
[1 § 1er. Pour l'application du présent article, on entend par:
1° activités: les activités définies à l'article 4/2, alinéa 1er, 2 et 3, de l'arrêté royal du 22 janvier 2010 instituant des Sous-commissions paritaires du transport et de la logistique et fixant leur dénomination et leur compétence ainsi que les activités exercées dans le cadre des activités précitées avec des appareils de levage ou de manutention de toute nature.
2° donneur d'ordre: quiconque donne ordre d'exécuter ou de faire exécuter des activités de déménagement pour un prix;
3° entrepreneur:
- quiconque s'engage, pour un prix, à exécuter ou à faire exécuter des activités de déménagement pour un donneur d'ordre;
- chaque sous-traitant par rapport aux sous-traitants suivants;
4° sous-traitant: quiconque, en ce compris un particulier, s'engage, soit directement, soit indirectement, à quelque stade que ce soit, à exécuter ou à faire exécuter pour un prix, une activité ou une partie d'une activité de déménagement confiée à l'entrepreneur ou à mettre des travailleurs à disposition à cet effet.
§ 2. Le donneur d'ordre qui, pour les activités visées au § 1er, 1°, fait appel à un entrepreneur qui a des dettes sociales au moment de la conclusion de la convention, est solidairement responsable du paiement des dettes sociales de son cocontractant.
L'entrepreneur qui, pour les activités visées au § 1er, 1°, fait appel à un sous-traitant qui a des dettes sociales au moment de la conclusion de la convention, est solidairement responsable du paiement des dettes sociales de son cocontractant.
Les articles 5.160 à 5.165 du Code civil sont applicables à la responsabilité solidaire visée aux alinéas précédents.
La responsabilité solidaire est limitée au prix total des activités, non compris la taxe sur la valeur ajoutée, concédées à l'entrepreneur, ou au sous-traitant.
L'entrepreneur sans personnel, qui voit sa responsabilité solidaire engagée en application des § § 2 et 3, est assimilé à un employeur débiteur et est renseigné comme tel dans les banques de données visées à l'article 184 de la présente loi, s'il ne s'acquitte pas des sommes réclamées dans les trente jours de l'envoi d'une mise en demeure recommandée.
L'entrepreneur identifié à l'Office national de Sécurité sociale en qualité d'employeur qui n'a pas de dettes sociales propres et qui voit sa responsabilité solidaire engagée en application des § 2, alinéa 1er, et 2 et § 3 est renseigné comme débiteur dans les banques de données visées à l'article 12 de la présente loi, s'il ne s'acquitte pas des sommes réclamées dans les trente jours de l'envoi d'une mise en demeure recommandée.
On entend par dettes sociales propres, les sommes qu'un employeur est susceptible de devoir à l'Office national de Sécurité sociale. Est considéré comme étant débiteur auprès de l'Office national de sécurité sociale, l'employeur qui n'a pas transmis à l'Office national de sécurité sociale toutes les déclarations requises jusque et y compris celles relatives à l'avant-dernier trimestre écoulé. Le Roi en établit la liste. Il peut déterminer un montant en cotisations, majorations, indemnités forfaitaires, intérêts de retard ou frais judiciaires en deçà duquel l'employeur n'est pas considéré comme débiteur. De même, Il précise quelles sont les données qui doivent être en possession de l'Office national de Sécurité sociale.
Sont aussi considérées comme dettes sociales, les sommes réclamées au titre de la responsabilité solidaire dans les situations visées aux alinéas 5 et 6.
La responsabilité solidaire visée au présent paragraphe s'étend également aux dettes sociales des associés d'une société momentanée, d'une société interne ou d'une société simple, qui agit comme entrepreneur ou sous-traitant.
La responsabilité solidaire visée au présent paragraphe s'applique également aux dettes sociales de l'entrepreneur ou du sous-traitant qui prennent naissance en cours d'exécution de la convention.
§ 3. Lorsque le paiement des sommes réclamées auprès d'un sous-traitant en application de la responsabilité solidaire visée au § 2, alinéas 1er et 2, n'a pas ou pas totalement été effectué, l'entrepreneur visé au § 8, ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci.
La responsabilité solidaire, s'exerce d'abord dans le chef de l'entrepreneur qui a fait appel au sous-traitant qui n'a pas ou pas totalement payé les sommes exigé de lui en application du § 2, alinéas 1er et 2.
```

### social-security-act-1969-fr p-f2ded16eb03950c166f3d38f (context by lk-61327fd3-8758-4ff7-8109-343267a227fe)

```text
Elle s'exerce ensuite successivement à l'égard des entrepreneurs intervenant à un stade précédent, lorsque l'entrepreneur visé à l'alinéa précédent, s'est abstenu d'acquitter les sommes qui lui sont réclamées, dans les trente jours de l'envoi d'une mise en demeure recommandée.
§ 4. Pour l'application du paragraphe 2, alinéa 7, est considéré comme n'étant pas débiteur auprès de l'Office national de sécurité sociale, l'employeur qui:
- a transmis à l'Office précité toutes les déclarations requises jusque et y compris celles relatives à l'avant-dernier trimestre écoulé;
- n'est pas redevable de plus de 2.500 euros en cotisations, majorations, indemnités forfaitaires, intérêts de retard ou frais judiciaires.
§ 5. Le donneur d'ordre qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un entrepreneur qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 pourcent du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
L'entrepreneur qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un sous-traitant qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 pourcent du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
Le cas échéant, les retenues et versements visés au présent paragraphe sont limités au montant des dettes de l'entrepreneur ou sous-traitant au moment du paiement.
Lorsque la retenue et le versement visés au présent paragraphe ont été effectués correctement lors de chaque paiement de tout ou partie du prix des activités à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, la responsabilité solidaire visée au § 2 n'est pas appliquée.
Lorsque la retenue et le versement visés au présent paragraphe n'ont pas été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, les montants éventuellement versés sont déduits, lors de l'application de la responsabilité solidaire visée au § 2, du montant pour lequel le donneur d'ordre ou l'entrepreneur est rendu responsable.
Lorsque le donneur d'ordre ou l'entrepreneur constate, à l'aide des banques de données visées à l'article 184 de la présente loi, qu'il est dans l'obligation de faire des retenues sur les factures présentées par son cocontractant, et que le montant de la facture qui lui est présentée est supérieur ou égal à 7.143 euros, il invite son cocontractant à lui produire une attestation établissant le montant de sa dette en cotisations, majorations de cotisations, sanctions civiles, intérêts de retard et frais judiciaires. L'attestation en question tient compte de la dette à la date du jour à laquelle elle est établie. Le Roi détermine la durée de validité de ladite attestation. Si son cocontractant affirme que les dettes sont supérieures aux retenues à effectuer ou ne lui produit pas l'attestation en question dans le mois de la demande, le donneur d'ordre ou l'entrepreneur retient et verse à l'Office national précité 35 pourcent du montant de la facture.
Le Roi peut adapter le montant de 7.143 euros visé à l'alinéa précédent.
Lorsque l'entrepreneur est un employeur non établi en Belgique, qui n'a pas de dettes sociales en Belgique et dont tous les travailleurs sont en possession d'un certificat de détachement valable, les retenues visées au présent paragraphe, ne s'appliquent pas au paiement qui lui est dû.
Le Roi détermine les conditions et modalités d'envoi des renseignements que doivent fournir les personnes visées au présent paragraphe à l'Office national précité.
Le Roi fixe les modalités selon lesquelles l'Office national précité répartit les montants versés en application des alinéas 1er et 2, afin de payer à l'Office national, tant en ce qui concerne les cotisations que les frais judiciaires, majorations de cotisations, indemnités forfaitaires et intérêts de retard.
Le Roi détermine le délai dans lequel ce montant peut être imputé, ainsi que les modalités de remboursement ou d'affectation du solde éventuel.
Le Roi détermine le délai dans lequel le cocontractant récupère le montant versé dans la mesure où les versements dépasseraient le montant des dettes.
§ 6. Le donneur d'ordre et l'entrepreneur qui n'ont pas effectué le versement visé au § 5, alinéa 1er ou 2, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
En cas d'application de la responsabilité solidaire visée au paragraphe 2, les sommes réclamées au titre de ladite responsabilité solidaire et des majorations ne peuvent excéder le montant de la dette du cocontractant pour lequel la responsabilité solidaire a été engagée.
Le donneur d'ordre ou l'entrepreneur, visé au premier alinéa, peut faire part de ses moyens de défense dans les trente jours de la notification de la décision.
L'Office national de sécurité sociale peut sur la base des éléments du dossier accorder une réduction jusqu'à 20 pourcent du montant originel de la majorations appliquée.
```

### subcontracting-act-2024-05-15 p-84a7113fb4adee4aa17f1235 (cited by lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-61327fd3-8758-4ff7-8109-343267a227fe, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2° het wordt aangevuld met een paragraaf 4, luidende:
" § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### social-security-act-1969 p-36d2ffb1818387d6e6aa7cac (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### social-security-act-1969 p-68efc980ccdd8f47e947b07b (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.]1
----------
(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>
Afdeling 3. - Toezicht.
```

### social-security-act-1969 p-839872c9a78640c0106eee38 (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Art. 31.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 52, 041; Inwerkingtreding : 01-07-2011>
```

### social-security-act-1969 p-e04a28d4744696db1918b25f (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### wage-protection-act-1965 p-1db3c3d98a6293750a5dd983 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 10. <W 2002-06-26/55, art. 82, 011; Inwerkingtreding : 01-07-20005> Voor het loon is van rechtswege rente verschuldigd met ingang van het tijdstip waarop het eisbaar wordt.
Die rente wordt berekend op het loon, vooraleer de in artikel 23 bedoelde inhoudingen in mindering zijn gebracht.
```

### wage-protection-act-1965 p-9b60b0cb5a9bb563c4311a5a (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 11. Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt, onverminderd, wat betreft de handelsvertegenwoordigers, het bepaalde in de wet tot instelling van hun statuut.
In zodanig geval moet de uitbetaling van het nog verschuldigde loon, indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald. <W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>
De post- of banktaks mag niet worden afgetrokken van het loon.
```

### wage-protection-act-1965 p-27c2e51343f7ce75089fcc09 (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 12. De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in.
Zij geldt slechts als ontvangstbewijs.
```

### wage-protection-act-1965 p-cb9b98830cf8341554c19cd8 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 13. Het loon moet derwijze worden uitbetaald dat de werknemer zich niet tijdens een gewone rustdag moet verplaatsen.
```

### employment-contracts-act-1978 p-45b96be775c03d3b5544ce68 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 98. Bij ontstentenis van contractuele bepalingen, is het commissieloon eisbaar vijftien dagen na de afgifte van de staat en eventueel van de in artikel 97 bedoelde documenten.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, wordt deze maandelijks uitbetaald.
```

### employment-contracts-act-1978 p-747acc2dd3d0f91862af2a50 (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 99. Ingeval de overeenkomst een einde neemt, (...), is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen. <W 1985-07-17/41, art. 14, 010>
Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order.
Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst.
```

### employment-contracts-act-1978 p-fc44a14c0d29e01167b72927 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 100. Het commissieloon verschuldigd tijdens de uitvoering, gedurende de schorsing of na het einde van de overeenkomst, brengt rechtens intrest op vanaf de datum van de eisbaarheid ervan.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, brengt het rechtens intrest op vanaf de normale betaaldag.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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

### various-fiscal-provisions-act-2024-05-12 p-0a88afbe7a51d152f47a0e33 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Artikel 51 treedt in werking op 1 januari 2026 en is van toepassing op de kosten voor de levering die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026 en de verdeelkostprijzen die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026.
HOOFDSTUK 5. - Belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement
```

### various-fiscal-provisions-act-2024-05-12 p-586c458d4878a2334fd74dd4 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° treinabonnement: een vervoersbewijs op naam voor verplaatsingen met de trein dat in hoofdzaak is ontworpen voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling en geldig is voor de verplaatsingen tussen een bepaalde vertrek- en aankomstplaats. Een gecombineerd of geïntegreerd vervoerbewijs voor meerdere vervoersmiddelen waaronder de trein wordt gelijkgesteld met een treinabonnement voor het gedeelte dat op de trein betrekking heeft;
2° referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;
3° tussenkomst van de werkgever: de tussenkomst in een treinabonnement die bij toepassing van artikel 38, § 1, eerste lid, 9°, a, van het Wetboek is vrijgesteld van inkomstenbelastingen, desgevallend beperkt tot de tussenkomst die zou verschuldigd zijn voor een treinabonnement voor dezelfde periode/duur en dezelfde afstand in tweede klasse;
4° referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
5° verhoogde tussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een treinabonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst op de datum van de betaling of toekenning van de tussenkomst van de werkgever en, anderzijds, de prijs van het referentie-abonnement voor dezelfde afstand op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
6° verhogingspercentage: het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;
7° Wetboek: het Wetboek van de inkomstenbelastingen 1992.
```

### various-fiscal-provisions-act-2024-05-12 p-e30bd877c4550155cdeee4b9 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 57. § 1. Aan de belastingplichtigen die onderworpen zijn aan de personenbelasting, de vennootschapsbelasting, de rechtspersonenbelasting of de belasting van niet-inwoners en een werkgever zijn als bedoeld in het tweede lid, wordt onder de in het derde en vierde lid vermelde voorwaarden een belastingkrediet verleend voor de verhoging van de tussenkomst van de werkgever in een treinabonnement.
Het in het eerste lid bedoelde belastingkrediet wordt verleend aan:
1° de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
3° de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt.
Het belastingkrediet wordt:
1° verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;
2° niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling als bedoeld in artikel 40 van het openbaredienstcontract gesloten tussen de Staat en de NMBS van toepassing is;
3° niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget;
4° niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;
5° wat de aan de belasting van niet-inwoners onderworpen belastingplichtigen betreft, enkel verleend voor de tussenkomst van de werkgever die, de toepassing van paragraaf 4 buiten beschouwing gelaten, drukt op de in België behaalde of verkregen inkomsten die aan één van de in het eerste lid vermelde belastingen zijn onderworpen;
6° enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd.
§ 2. Het bedrag van het belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement is gelijk aan het product van:
- het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en
- het verhogingspercentage.
§ 3. Het belastingkrediet wordt verleend voor elk belastbaar tijdperk dat verbonden is met de aanslagjaren 2024, 2025, 2026, 2027 of 2028 voor de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
§ 4. In afwijking van de artikelen 49, 183 en 235, van het Wetboek, is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar.
```

### various-fiscal-provisions-act-2024-05-12 p-98820bdd8b2f43f17f993f05 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 58. § 1. Het in dit hoofdstuk bedoelde belastingkrediet wordt volledig met de personenbelasting, vennootschapsbelasting, rechtspersonenbelasting of belasting van niet-inwoners verrekend.
Het belastingkrediet wordt tevens verrekend met de in titel VIII van het Wetboek bedoelde aanvullende belastingen op de personenbelasting.
Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt.
§ 2. Het in dit hoofdstuk bedoelde belastingkrediet wordt:
1° voor de toepassing van artikel 158 van het Wetboek aangemerkt als een belastingkrediet dat betrekking heeft op de in dat artikel vermelde inkomsten;
2° voor de toepassing van artikel 245, eerste lid, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
3° voor de toepassing van artikel 413/1, § 1, tweede lid, eerste en derde streepje, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
4° voor de toepassing van artikel 413/1, § 1, tweede lid, tweede en vierde streepje, van het Wetboek gelijkgesteld met de in de artikelen 289quater tot 295 van het Wetboek bedoelde voorafbetalingen, voorheffingen en andere elementen.
```

### various-fiscal-provisions-act-2024-05-12 p-c7e40971f899372709f2ae74 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 59. De bepalingen van de artikelen 56 tot 58 worden voor de toepassing van artikel 344, § 1, van het Wetboek gelijkgesteld met een bepaling van hetzelfde Wetboek.
```

### various-fiscal-provisions-act-2024-05-12 p-2492181937206913f2ab9310 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 60. De Koning kan:
- de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;
- nadere regels vastleggen voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet op de tussenkomst in een gecombineerd of geïntegreerd vervoerbewijs.
```

### various-fiscal-provisions-act-2024-05-12 p-19c777947922027fe031bf38 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 61. Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
TITEL 3. - WIJZIGINGEN VAN DE PROGRAMMAWET VAN 27 DECEMBER 2004
```

### various-fiscal-provisions-act-2024-05-12 p-5c7638e7d7931eecfa89dc02 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 62. In artikel 429, § 5, van de programmawet van 27 december 2004, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in punt 2) worden de woorden "en dit op schriftelijke aanvraag ingediend bij de diensten aangeduid door de administrateur-generaal van de douane en accijnzen." vervangen door de woorden "en dit op elektronische wijze ingediend via de online applicatie PDIE van de FOD Financiën via dewelke de aanvragers online een aanvraag indienen voor de terugbetaling van accijnzen zoals omschreven in punt 1).";
2° punt 6), opgeheven bij de programmawet van 19 december 2014, wordt hersteld als volgt:
"6) a) De in het kader van punt 2) ingezamelde persoonsgegevens worden verwerkt in het kader van de artikelen 4 en 209/2 van de algemene wet van 18 juli 1977 inzake douane en accijnzen.
b) De verwerkingsverantwoordelijke voor de in het kader van punt 2) verzamelde en verwerkte persoonsgegevens is de Federale Overheidsdienst Financiën.
c) De personen die toegang hebben tot deze gegevens zijn de personeelsleden van de Algemene Administratie van de Douane en Accijnzen.
d) De volgende categorieën van persoonsgegevens worden verwerkt:
1° naam, adres, e-mailadres en telefoonnummer;
2° KBO-nummer of rijksregisternummer voor de in België gevestigde personen;
3° BIS-nummer en btw-nummer voor de niet in België gevestigde personen;
4° indien van toepassing adres van de zetel;
5° vergunningsnummer van de vergunning energieproducten en elektriciteit;
6° het bedrag van de terugbetaling;
7° het bankrekeningnummer waarop de terugbetaling moet uitgevoerd worden en de naam en het adres van de begunstigde.
e) De bewaartermijn van de in het kader van punt 2) ingezamelde persoonsgegevens bedraagt tien jaar na indiening van de terugbetalingsaanvraag bedoeld in punt 2)."
```

### subcontracting-act-2024-05-15 p-a45996409c242f3e3ff2b82b (context by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 159. In hoofdstuk VI/1 van dezelfde wet wordt een afdeling 3 ingevoegd, luidende:
"Afdeling 3. Databank voor de controle op loonschulden.".
```

### wage-protection-act-1965 p-b529326b285dd021b230a4da (context by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 35/13.[1 Kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in recht optreden ter verdediging van de rechten van de in België illegaal verblijvende onderdaan van een derde land die er tewerkgesteld is of was :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot de regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot de regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
4° het [2 interfederaal Centrum voor gelijke kansen en bestrijding van discriminatie en racisme]2 , alsook elke andere door de Koning bepaalde instelling van openbaar nut en vereniging bedoeld door of krachtens artikel 8, eerste lid, 4°, van de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen.
Het optreden van de organisaties, instellingen van openbaar nut en verenigingen laat het recht van de illegaal verblijvende onderdaan van een derde land, bedoeld in het eerste lid, onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
De organisaties, instellingen van openbaar nut en verenigingen, bedoeld in het eerste lid, mogen optreden zonder een vorm van machtiging van de illegaal verblijvende onderdaan van een derde land.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 27, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2013-08-17/43, art. 10, 024; Inwerkingtreding : 15-03-2014>
```

### wage-protection-act-1965 p-712d507d44e2c32ea78a1e09 (cited by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 35/14. [1 Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;
7° de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 160, 036; Inwerkingtreding : 01-07-2025>
```

### subcontracting-act-2024-05-15 p-b14b4439d4fb1ef995074b12 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 181. Dit hoofdstuk is van toepassing op:
1° de werknemers die activiteiten uitvoeren voor de in 2° bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, met inbegrip van de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1°bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en zelfstandigen bedoeld in artikel 139 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2° de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer verhuisactiviteiten verrichten;
3° de aannemers en onderaannemers;
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden verricht.
Onderafdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### subcontracting-act-2024-05-15 p-c62810d2148c117c84e50dc6 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 182. § 1. Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, of;
2° door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2°, bedoelde registratie ten minste moet beantwoorden.
§ 2. Het registratiesysteem bedoeld in § 1, 1°, omvat:
1° een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank.
Onderafdeling 4. - Registratiegegevens en verwerking ervan
```

### subcontracting-act-2024-05-15 p-3219cbcb43cc7387bae6d9e9 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 183. § 1. Het registratiesysteem bedoeld in artikel 182, § 1, eerste lid, 1°, en de registratiewijze, bedoeld in artikel 182, § 1, eerste lid, 2°, geven de volgende gegevens weer:
1° het identificatienummer van de natuurlijke persoon bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats waar de verhuisactiviteiten worden verricht;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de arbeidsplaats waar verhuisactiviteiten worden verricht;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6° het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats.
§ 2. De gegevens bedoeld in § 1 zijn sociale gegevens van persoonlijke aard bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
§ 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem, bedoeld in artikel 182 moet beantwoorden met name:
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van dit hoofdstuk.
```

### subcontracting-act-2024-05-15 p-e7c24ca92970f1e79e4f7d75 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 191. De verwerkingsverantwoordelijke treft de passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van de persoonsgegevens tegen toevallige of ongeoorloofde vernietiging, tegen toevallig verlies, evenals tegen de wijziging van of de toegang tot, en iedere andere niet toegelaten verwerking van persoonsgegevens.
Deze maatregelen verzekeren een passend beveiligingsniveau, rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen persoonsgegevens en de potentiële risico's.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in dit artikel nader bepalen.
```

### subcontracting-act-2024-05-15 p-22704dfbb1900e3462e8387d (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 192. De aannemer stelt het registratiesysteem ter beschikking van de onderaannemers op wie hij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toepassen.
Elke aannemer op wie een opdrachtgever een beroep doet voor verhuisactiviteiten is ertoe gehouden het registratiesysteem te gebruiken.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid beroep doet of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toe te passen.
```

### subcontracting-act-2024-05-15 p-c45b36694943ab18ef2cf119 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 193. De in artikel 192 bedoelde personen, met uitzondering van de particulier, zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in dit artikel nader bepalen.
```

### subcontracting-act-2024-05-15 p-46db3e17683b078b0f3ec43a (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 194. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 183, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats waar verhuisactiviteiten worden verricht, registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in het tweede lid nader bepalen.
```

### subcontracting-act-2024-05-15 p-a8b92e6dce678896960f4348 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 195. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een onderaannemer is verantwoordelijk voor de aflevering aan deze onderaannemer van het registratiemiddel, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
```

### subcontracting-act-2024-05-15 p-24776184f99dae71a37f70a0 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 196. Elke natuurlijke persoon bedoeld in artikel 180 die zich aanbiedt op een arbeidsplaats waar verhuisactiviteiten worden verricht, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats te registreren.
```

### subcontracting-act-2024-05-15 p-3cd605190433c6de16bb1495 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 197. De verplichtingen in verband met de aanwezigheidsregistratie die in toepassing van deze afdeling berusten bij de werkgever, zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Onderafdeling 5. - Sancties
```

### subcontracting-act-2024-05-15 p-cd32204b87b4b843c4071417 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 198. De inbreuken op de bepalingen van de onderafdeling 4. Registratiegegevens en verwerking ervan en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze afdeling en de uitvoeringsbesluiten ervan.
```

### subcontracting-act-2024-05-15 p-c36b53952e90e5bd98629b00 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 199. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/6 ingevoegd, luidende:
"Art. 137/6. Aanwezigheidsregistratie op de plaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 3 worden bestraft:
1° de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 182, op artikel 192, tweede tot vierde lid, op artikel 193, op artikel 194 en op artikel 195, tweede en derde lid, van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen;
2° de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 195, eerste lid, van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen.
Voor de inbreuken bedoeld in het eerste lid wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen.".
```

### subcontracting-act-2024-05-15 p-c5ea62a9a9e6f17dd3935988 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 149. In hoofdstuk VI/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt tussen afdeling 1/1 en afdeling 2 een afdeling 1/2 ingevoegd, luidende: "Afdeling 1/2. Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector.".
```

### subcontracting-act-2024-05-15 p-451fd146a9729a9ca9b7dd23 (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 150. In afdeling 1/2, ingevoegd bij art. 149, wordt een artikel 35/6/6 ingevoegd, luidende:
"Art. 35/6/6. § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.".
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### wage-protection-act-1965 p-86e701ad5c57d198f3e831a4 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/5. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 17, 027; Inwerkingtreding : 30-12-2016>
Afdeling 1/2. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 149, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-941cdaff49f9648ee7c2d504 (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/6. [1 § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c52db8eeea98f7f32638b2e6 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/7. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>
```

### social-penal-code-2010 p-a0fd7920450c2c9776a6e431 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 49/4. [1 De schriftelijke kennisgeving van de invoering van de identificatiegegevens van een onderneming in
de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers
De sociaal inspecteurs brengen de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de wet van
12 april 1965 betreffende de bescherming van het loon der werknemers schriftelijk ervan op de hoogte dat,
naargelang van het geval, de identificatiegegevens van hun aannemer of van de onderaannemer die na hem
volgt, ingevoerd werden in de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de
bescherming van het loon der werknemers.
Deze kennisgeving vermeldt:
1° de identificatiegegevens van de aannemer werkgever of van de onderaannemer werkgever, zoals
vastgesteld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers;
2° de datum waarop voormelde identificatiegegevens ingevoerd werden in de databank bedoeld in het artikel
35/15 van de voormelde wet van 12 april 1965;
3° de identiteit en het adres van de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de
voormelde wet van 12 april 1965, die de ontvangers zijn van deze kennisgeving;
4° de plaats(en) waar, naar gelang van het geval, de werkzaamheden in de verhuissector in de zin van artikel
35/6/6, § 1, 1°, van de wet van 12 april 1965, uitgevoerd worden door de werknemers van, naar gelang van het
geval, de aannemer werkgever of de onderaannemer werkgever ten behoeve van de hoofdelijk aansprakelijke
personen bedoeld in artikel 35/6/8 van dezelfde wet van 12 april 1965.
```

### social-penal-code-2010 p-cc2aaaa9cb0b0ab4a6440998 (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Een afschrift van de in het tweede lid bedoelde kennisgeving wordt overgemaakt aan de aannemer of de
onderaannemer waarop deze kennisgeving betrekking heeft.
De Koning kan aan de in het tweede lid opgenomen lijst andere vermeldingen toevoegen.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de
verwerking van de gegevens bedoeld in paragraaf 2 en de gegevens die krachtens paragraaf 4 worden
toegevoegd.
De in het tweede lid bedoelde gegevens en deze toegevoegd krachtens het vierde lid worden door de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg bewaard zolang de identificatiegegevens van de
werkgever aannemer of de werkgever onderaannemer, bedoeld in artikel 35/15 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, in de databank bedoeld in datzelfde artikel 35/15 zijn
opgenomen, zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de verzending
van de kennisgeving aan de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van dezelfde wet van 12
april 1965.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>
Afdeling 4. - Hoedanigheid van officier van gerechtelijke politie
```

### social-penal-code-2010 p-bb0677ef650701806fbc4fc4 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 50. Aanwijzing
De door de Koning aangewezen sociaal inspecteurs worden bekleed met de hoedanigheid van officier van
gerechtelijke politie, hulpofficier van de procureur des Konings en van de arbeidsauditeur.
De Koning bepaalt de voorwaarden betreffende de ervaring en de opleiding van deze sociaal inspecteurs.
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van arti
[... 3629 characters]
onds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het derde lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 3. De aannemer en de intermediaire aannemer die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doen op een onderaannemer waarvan de identificatiegegevens vóór het begin van uitvoering van die werkzaamheden zijn opgenomen in de databank bedoeld in artikel 35/15, zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze onderaannemer, en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke personen uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de onderaannemer die rechtstreeks met de aannemer of de intermediaire aannemer een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, zijn de aannemer en de intermediaire aannemer verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van hun rechtstreekse onderaannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
```

### wage-protection-act-1965 p-e628128c617d74346879ad0d (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd; excerpt; retrieve the complete passage with source.passages)

```text
[... 4591 characters before]
loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c302716a84d153a3d55b4b29 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/9. [1 § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 153, 036; Inwerkingtreding : 01-07-2025>
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
Art. 152. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/8 ingevoegd, luidende:
"Art. 35/6/8. § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever 
[... 2125 characters after]
```

### subcontracting-act-2024-05-15 p-3d8208a517e8d0226602b717 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
[... 4904 characters before]
loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.".
```

### subcontracting-act-2024-05-15 p-159be62291c5d2c48b943b8f (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 153. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/9 ingevoegd, luidende:
"Art. 35/6/9. § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.".
```

### subcontracting-act-2024-05-15 p-e526e8d563d670738f83f3db (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 155. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/11 ingevoegd, luidende:
"Art. 35/6/11. § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.".
```

### subcontracting-act-2024-05-15 p-f6a17ef20d0e4fb1134f48de (cited by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 156. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/12 ingevoegd, luidende:
"Art. 35/6/12. De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen op de plaats of de plaatsen bedoeld in artikel 49/4, tweede lid, 4°.
De in artikel 35/6/8 bedoelde hoofdelijk aansprakelijke personen hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht.".
```

### subcontracting-act-2024-05-15 p-009024116de38904bb74d406 (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 157. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/13 ingevoegd, luidende:
"Art. 35/6/13. De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten:
1° de representatieve werknemers- en werkgeversorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is.
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.".
```

### wage-protection-act-1965 p-27e24f991207596e4456d2af (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/11. [1 § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 155, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-a1ca2951e549d4573a3eef74 (cited by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/12. [1 De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen op de plaats of de plaatsen bedoeld in artikel 49/4, tweede lid, 4°.
De in artikel 35/6/8 bedoelde hoofdelijk aansprakelijke personen hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 156, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-ad6a99e196695e2692ab37d4 (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/13. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten:
1° de representatieve werknemers- en werkgeversorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is.
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 157, 036; Inwerkingtreding : 01-07-2025>
Afdeling 2. - [1 Bijzondere regeling in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 20, 023; Inwerkingtreding : 04-03-2013>
```

