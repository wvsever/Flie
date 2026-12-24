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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3

- inputSha256: `92c09afa241539945689f2ff7b71d3d62743cb0e335b3554e7b8321f2cba6063`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-6ed197da2adc8ccb9e20bcd7 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (cited), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), wage-protection-act-1965/p-fa4067b01e59c94cc7e9b746 (cited), wage-protection-act-1965/p-888f8acfb006f03cc2aff938 (cited), wage-protection-act-1965/p-703d214a04f4b17b473f04c5 (cited), wage-protection-act-1965/p-1251dd991f9396df77d8b6ff (context), wage-protection-act-1965/p-e754293551c4721f3e247df9 (context), wage-protection-act-1965/p-b09b01a7dbd107609bf7238d (cited), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-ea6425a92b9d4a2cb480f259 (context), economic-law-code-2013/p-d05ad117aced2a9a4cbf50f9 (cited), economic-law-code-2013/p-fe15cea126f232f9e1b5f95e (cited), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), economic-law-code-2013/p-8eeeeb9569b932379926f1bc (context), economic-law-code-2013/p-cb16d4a007723d7052d80e64 (cited), economic-law-code-2013/p-c87f01462c9e76df16af2055 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), economic-law-code-2013/p-58e4bcff87d3125e364f9e8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3","kind":"deadline","title":"Wage Protection Act arts. 27 to 30: wage assignment needs a separate deed; the employer as ceded debtor withholds nothing after the worker's opposition within 10 days and informs the assignee within 5 days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen tien dagen na de verzending van de in artikel 28,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Op straffe van nietigheid geschieden alle in de artikelen 28,"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bij aangetekende zending, bij deurwaardersexploot"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-703d214a04f4b17b473f04c5","quote":"In geval van verzet roept de overnemer de overdrager bij aangetekende brief"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d05ad117aced2a9a4cbf50f9","quote":"Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-cb16d4a007723d7052d80e64","quote":"<W 2024-12-20/49, art. 47, 139; Inwerkingtreding : 24-01-2025>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-fe15cea126f232f9e1b5f95e","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>"}],"actor":{"text":"The employer as ceded debtor (gecedeerde schuldenaar) of an assigned wage.","evidenceIds":["e5","e6"]},"action":{"text":"Executes a wage assignment only after the assignee's notices; if the worker opposes, informs the assignee and withholds nothing until a justice of the peace validates the assignment.","evidenceIds":["e3","e6","e7","e10"]},"conditions":[{"text":"The assignment must be in a deed separate from the main obligation, on pain of nullity; notices go by registered post or bailiff (some also by an agreed electronic procedure).","evidenceIds":["e1","e2","e8","e9"]}],"exceptions":[{"text":"The chapter does not apply (except arts. 34, second paragraph, and 34bis) when the assignment is made in an authentic deed.","evidenceIds":["e11"]},{"text":"This authentic-deed exception does not apply to an assignment made in the framework of a mortgage credit agreement governed by Book VII of the Code of Economic Law: art. VII.147/2, para. 1 (Title 4, Chapter 2, which applies only to mortgage credit) subjects it to arts. 27 to 35 except art. 34, so the separate-deed, opposition and no-withholding rules apply even when the assignment is in an authentic deed. For consumer credit, art. VII.89, para. 1 refers to arts. 27 to 35 without excluding art. 34.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The worker may oppose within 10 days after dispatch of the assignee's notice under art. 28, 1°; the employer informs the assignee within 5 days after dispatch of the worker's letter.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5, p-83f398a454ce6fc766591b23, p-888f8acfb006f03cc2aff938, p-b09b01a7dbd107609bf7238d, p-fa4067b01e59c94cc7e9b746; p-6599dbc135a0302c7ae14e29 and p-703d214a04f4b17b473f04c5 are context.","Arts. 28 and 31 (p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5) are context.","Out of Flie's scope (payroll); recorded because the employer has duties as ceded debtor.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: both periods of art. 29 run from dispatch ('na de verzending'), now stated in the timing. Coverage gap: the ceded debtor's further duties are not recorded in this or any other proposition: art. 32 (p-95214bec1a16b8573d9308c1; when the employment ends before the deductions reach the amount of a validated assignment, send the notice of art. 31, second paragraph, to the assignee with the total withheld) and art. 33 (p-e754293551c4721f3e247df9; when the employment ends before the amount is reached or when it is reached, give the worker a statement of the periodic deductions and the total).","LR5 improvement 2026-12-15: added the carve-out of Code of Economic Law art. VII.147/2, para. 1 (mortgage credit; arts. 27 to 35 apply except art. 34, so the authentic-deed exception does not) and the contrast with art. VII.89, para. 1 (consumer credit; art. 34 not excluded), with evidence e12 to e14; both articles are recorded in lk-e28fad42-2512-4d0b-b508-050150199e3f. Whether a given credit agreement is mortgage or consumer credit, and the form in which a particular assignment was made, are facts this record does not decide. Related provision not used as evidence: Civil Code art. 5.183 (civil-code-book-5-obligations-2022, p-5d96c4b317ced013d2f01e8e) applies to an assignment of income 'onverminderd' arts. 27 to 35 and requires a notice to the assignor with the dependent-child declaration form."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-24","evidenceIds":["e15","e16","e17","e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.147, Art. 27, Art. 28, Art. 29, Art. 30, Art. 31, Art. 34, Art. VII.2, Art. VII.89. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-142913a9-0634-4aa3-a4e1-80164f887643

- inputSha256: `bce170e1405e882f8f567c3a6661e79d6b0cac0573e50613f3e97413e7e0ae74`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-703d214a04f4b17b473f04c5 (context), wage-protection-act-1965/p-1251dd991f9396df77d8b6ff (cited), wage-protection-act-1965/p-95214bec1a16b8573d9308c1 (context), wage-protection-act-1965/p-b09b01a7dbd107609bf7238d (cited), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (cited), wage-protection-act-1965/p-39d0d6820583596981ad297f (context), wage-protection-act-1965/p-e754293551c4721f3e247df9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-142913a9-0634-4aa3-a4e1-80164f887643","kind":"deadline","title":"Wage Protection Act arts. 31bis and 34bis: the assigning worker's declaration of dependent children raises the non-assignable part from the month after receipt, if the employer had 10 working days before the usual pay date","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"De overdrager die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"door middel van een formulier waarvan het model bepaald is door de minister van Justitie."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde voor zover deze beschikt over een termijn van tien werkdagen v"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-9dd0517f45301911b01584a9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"Op straffe van procedurele nietigheid van de overdracht vermeldt de authentieke akte dat de overdrager door de notaris in kennis is gesteld van het vermeerderingsmechanisme voor kind ten laste"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"en de overdrager op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"Iedere betwisting wordt door de overnemer of de overdrager aan de vrederechter voorgelegd"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, behalve in geval van verzet van de overdrager op grond van artikel 29, derde lid,"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting."},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-9dd0517f45301911b01584a9","quote":"Iedere betwisting wordt door de overnemer of de overdrager aan de beslagrechter voorgelegd"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-9dd0517f45301911b01584a9","quote":"De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-1251dd991f9396df77d8b6ff","quote":"<W 2006-07-20/39, art. 22, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-9dd0517f45301911b01584a9","quote":"<Ingevoegd bij W 2006-07-20/39, art. 24; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"}],"actor":{"text":"The employer as ceded debtor, on receipt of the worker's declaration.","evidenceIds":["e1","e3"]},"action":{"text":"Applies the increase of the non-assignable income for dependent children declared on the Justice Minister's model form.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The declaration only takes effect if, besides the ten working days, the dependent-child status is established according to the form and one of the proofs of art. 1409quater of the Judicial Code, and the worker declares on his honour that the child's income does not exceed the amount set by the King or was included in a joint tax return.","evidenceIds":["e3","e7","e8"]},{"text":"If the assignee or the worker (assignor) brings a dispute about the declaration before the justice of the peace (art. 31bis) or the attachment judge (art. 34bis) and the employer is notified of it by judicial letter, the employer keeps the disputed increase unavailable from the next pay date until notice of the order on the dispute, unless assignor and assignee agree otherwise; under art. 31bis this does not apply where the worker opposed the assignment under art. 29, third paragraph.","evidenceIds":["e4","e9","e10","e11","e12","e13"]},{"text":"For assignments by authentic deed (art. 34bis) the same mechanism applies, and the deed must state that the notary informed the worker of it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"From the month after receipt, provided the employer had ten working days before the usual pay date.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-1251dd991f9396df77d8b6ff, p-9dd0517f45301911b01584a9, p-b09b01a7dbd107609bf7238d.","Out of Flie's scope (payroll); recorded for completeness.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the dispute condition now names both parties who may bring the dispute, the court (justice of the peace or attachment judge), the notice to the employer by judicial letter and the art. 31bis carve-out for opposition under art. 29, third paragraph, which art. 34bis does not contain."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-30","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 31bis, Art. 34bis, Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1546a5c3-a206-439a-8fb8-4fda384a9db8

- inputSha256: `d3ef9db4b3cbdcb135c67b49fb7c685dfc012b40f9e12cdddfd82333233f3cf2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8c59a69275ce0872c76d984c (cited), wellbeing-at-work-code-2017/p-a201ff99408246dee5b063e1 (cited), wellbeing-at-work-code-2017/p-75f6dabfc8467678c2641bb4 (context), wellbeing-at-work-code-2017/p-4a90c90f8f573fecc04505a9 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1546a5c3-a206-439a-8fb8-4fda384a9db8","kind":"obligation","title":"Employer informs workers under health surveillance in advance of the purpose and nature of their examinations, asks the occupational physician for each required assessment stating the function, fixes the examination date with the medical department and tells the worker the date and type (Code arts. I.4-9 first paragraph and I.4-10)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a201ff99408246dee5b063e1","quote":"De werkgever verzoekt de preventieadviseur-arbeidsarts om een voorafgaande gezondheidsbeoordeling, een onderzoek bij werkhervatting"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8c59a69275ce0872c76d984c","quote":"De werkgever brengt de werknemers die aan het gezondheidstoezicht onderworpen worden vooraf op de hoogte van het doel en de aard van de preventieve medische onderzoeken"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a201ff99408246dee5b063e1","quote":"en vermeldt de functie of activiteit waarvoor deze gezondheidsbeoordeling vereist is."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a201ff99408246dee5b063e1","quote":"legt, in overleg met het departement of de afdeling belast met het medisch toezicht, de datum vast waarop de werknemer het preventief medisch onderzoek zal moeten ondergaan. Hij deelt deze datum mee aan de werknemer evenals om welk soort onderzoek het gaat."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a201ff99408246dee5b063e1","quote":"<KB 2024-05-12/20, art. 16, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a201ff99408246dee5b063e1","quote":"<KB 2024-05-12/20, art. 16, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Inform workers in advance of the purpose and nature of preventive medical examinations, vaccinations and tuberculin tests and the procedure; request each prior assessment, return-to-work examination, continued or extended surveillance or maternity-protection examination stating the function or activity; set the date with the medical department and inform the worker of the date and type of examination.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"First paragraph of art. I.4-10 as replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: an office planning feature could hold the appointment date and type and notify the worker, without medical results.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-10, Art. I.4-9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-177c0fcd-941d-4474-a2e8-e6d8f940dd64

- inputSha256: `434acf30fddf975b174429662d5a2411329496f64167b3fa3076ca3a572a08a0`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-fb9c11f47c62cace6f69b970 (context), wage-protection-act-1965/p-f60d41fe83b190fc6ddd74eb (cited), wage-protection-act-1965/p-44e738e4a9114107d5c945fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-177c0fcd-941d-4474-a2e8-e6d8f940dd64","kind":"reference","title":"Wage Protection Act art. 36: employers must comply with the decrees implementing royal decree no. 5 of 23 October 1978 on keeping social documents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-f60d41fe83b190fc6ddd74eb","quote":"De werkgevers, met uitzondering van de door artikel 1, tweede lid,"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-f60d41fe83b190fc6ddd74eb","quote":"moeten zich schikken naar de bepalingen van de besluiten genomen ter uitvoering van (het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten)."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-f60d41fe83b190fc6ddd74eb","quote":"De Koning kan het geheel of een deel van de bepalingen van (het voormelde koninklijk besluit nr 5 van 23 oktober 1978) en van de uitvoeringsbesluiten ervan toepasselijk maken op de door artikel 1, tweede lid,"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-f60d41fe83b190fc6ddd74eb","quote":"<W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-f60d41fe83b190fc6ddd74eb","quote":"<W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>"}],"actor":{"text":"Employers, other than persons assimilated to employers under art. 1, second paragraph, 2°.","evidenceIds":["e1"]},"action":{"text":"Comply with the decrees implementing royal decree no. 5 of 23 October 1978 on keeping social documents.","evidenceIds":["e2"]},"conditions":[{"text":"The King may extend those rules to the assimilated employers.","evidenceIds":["e3"]}],"timing":[{"text":"Wording since 1 March 1998 (Act of 13 February 1998).","evidenceIds":["e4"]}],"limitations":["Research package rq-6fa0a4bbfaf6893f4bc182b0a5dc0a1b; passages cited: p-f60d41fe83b190fc6ddd74eb.","Royal decree no. 5 and its implementing royal decree of 8 August 1980 are saved (social-documents-royal-decree-5-1978, social-documents-royal-decree-1980) and recorded separately: lk-e97c56f9-e876-40c1-8b41-72296f86874f and lk-22741d4b-a464-4839-a0a4-c3f626ea8cab (scope and list of social documents), lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5, lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4 and lk-01eeb078-a384-4b05-b058-91b4961e1e67 (individual account) and lk-7a1cbeb9-153e-4389-983a-2eac24614b04 (commencement on 1 January 1981). They were not re-read for this proposition.","For Flie: time records Flie keeps are not the statutory social documents unless a specific rule says so; this must not be claimed.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-03-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-30491791-cb74-4e13-a1c7-a16fa35a6506

- inputSha256: `0fe81b3f02538d63faf99f1f641bb2ddf8edd90dc9176a06ccc37a3d7b6b065d`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context), wage-protection-act-1965/p-15cabdc4401969fe1d11c126 (cited), wage-protection-act-1965/p-eb6bb5351a200a37b10ff0f2 (cited), wage-protection-act-1965/p-2ec43794bc4c2929648b4bcb (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30491791-cb74-4e13-a1c7-a16fa35a6506","kind":"prohibition","title":"Wage Protection Act arts. 16 and 17: no one may hand over a worker's wage to, or have it collected by, canteen or shop operators, or habitually collect wages after advances or for a fee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"Zelfs op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere, al dan niet beloonde lastgeving, is het verboden:"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"de exploitant, de houder, de zaakvoerder of de vergunninghouder van een kantine, van een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht, of van een vermaakgelegenheid;"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-eb6bb5351a200a37b10ff0f2","quote":"er een gewoonte van te maken aan de werknemer zelfs om niet een geldvoorschot te geven en vervolgens van de werkgever of van zijnentwege het loon van die werknemer in ontvangst te nemen;"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-eb6bb5351a200a37b10ff0f2","quote":"er een gewoonte van te maken tegen vergoeding het loon van de werknemer in ontvangst te nemen."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"The employer, its family, household members and appointees (art. 16); anyone (art. 17).","evidenceIds":["e1","e3"]},"action":{"text":"May not, even under a power of attorney, hand a worker's wage to operators of canteens, shops or places of entertainment or their households, nor may those persons receive it; nobody may make a habit of advancing money to a worker and then collecting his wage, or of collecting wages for a fee.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-15cabdc4401969fe1d11c126, p-eb6bb5351a200a37b10ff0f2.","Low relevance to Flie; recorded for completeness of the package.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1965-08-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-32193c22-fd30-45be-a27c-93517e34b6f8

- inputSha256: `0220013d4718816b27229af52ce9ea2ad2c8b468eaac424142969fb6005eb7ab`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b97827b282790da8b81e5c70 (context), wellbeing-at-work-code-2017/p-1f85bf077645efb1a5210a7c (cited), wellbeing-at-work-code-2017/p-de486a62cdf95d388347d609 (context), wellbeing-at-work-code-2017/p-e090d76653949122e4e0272e (context), wellbeing-at-work-code-2017/p-78371a851de590b83746f40c (cited), wellbeing-at-work-code-2017/p-9c1ca3ae335d66a9dd86f76b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32193c22-fd30-45be-a27c-93517e34b6f8","kind":"obligation","title":"Employer must set a well-being training programme and give every worker sufficient training specific to his workstation or function at hiring, transfer or change of function, new or changed work equipment and new technology, repeated as needed, free of charge and during working time (Code arts. I.2-18 and I.2-21)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"De werkgever zorgt ervoor dat iedere werknemer een voldoende en aangepaste vorming in verband met het welzijn van de werknemers bij de uitvoering van hun werk ontvangt die speciaal gericht is op zijn werkpost of functie."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-78371a851de590b83746f40c","quote":"een programma op tot vorming inzake het welzijn van de werknemers bij de uitvoering van hun werk, rekening houdend met de gegevens van het globaal preventieplan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"bij indienstneming;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"bij een overplaatsing of verandering van functie;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"bij de invoering van een nieuw arbeidsmiddel of verandering van een arbeidsmiddel;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"bij de invoering van een nieuwe technologie."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"wordt indien nodig, op gezette tijden herhaald."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1f85bf077645efb1a5210a7c","quote":"De kosten van de vorming mogen niet ten laste zijn van de werknemers. De vorming wordt gegeven tijdens de werktijd."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Draw up a training programme for the hierarchical line and workers based on the global prevention plan, and give each worker workstation-specific training.","evidenceIds":["e2"]},"timing":[{"text":"Training is given in particular at hiring, at a transfer or change of function, when new or changed work equipment is introduced and when new technology is introduced; it is adapted to changing and new risks and repeated periodically if necessary.","evidenceIds":["e3","e4","e5","e6","e7"]}],"quantities":[{"text":"The training costs may not be charged to workers, and it is given during working time.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Sector rules (PC 124 basic safety training CAOs) add specific construction training duties covered by other propositions. Time spent in training counts as working time under this article, which matters for Flie's time records.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.2-21, Art. I.2-18."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905

- inputSha256: `074d31f04e9541e11161416c6ff3f0ca9785f5e84fb377a6a24ddf95d2debdeb`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-e27a51a10b6a5abb5dfa093c (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (cited), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905","kind":"obligation","title":"Wage Protection Act art. 4: wages in money (as opposed to in kind) are paid in legal Belgian currency; for work abroad, on the worker's request, in Belgian or local currency","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-90e60a778c8216a697caccd1","quote":"Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in Belgi"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-90e60a778c8216a697caccd1","quote":"Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-90e60a778c8216a697caccd1","quote":"hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-90e60a778c8216a697caccd1","quote":"De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in money (as opposed to in kind) in legal tender of Belgium when the worker works there.","evidenceIds":["e1"]},"conditions":[{"text":"For work abroad, on the worker's request, all or part of the wage in money is paid either in Belgian legal tender or in that of the country where the worker works.","evidenceIds":["e2","e3"]},{"text":"The employer must see that any exchange-rate guarantee it obtains for its order or tender is extended to the worker's wage.","evidenceIds":["e4"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-90e60a778c8216a697caccd1.","Relevant to Belgian construction workers sent to sites abroad; Flie handles no payments.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: 'het loon in geld' is rendered as the wage in money as opposed to in kind, whatever the payment method, instead of 'cash wages'."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1965-08-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-41d3e82c-e754-44c3-b43d-2d1fee09b066

- inputSha256: `bad5027648d0b0338f3aced25787dbafff5791382df865d8dc0c950978e1b2a3`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), wage-protection-act-1965/p-74540d749d13c9d6b77479ad (context), wage-protection-act-1965/p-cd63b65f0760819b5cfcb918 (cited), wage-protection-act-1965/p-8028c64d5405b5cfab566411 (cited), wage-protection-act-1965/p-76b530951cd02bd6b9601b7e (cited), wage-protection-act-1965/p-108b51f52b5063f881e7e644 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41d3e82c-e754-44c3-b43d-2d1fee09b066","kind":"definition","title":"Wage Protection Act arts. 1, 1bis and 2: scope (workers, apprentices and persons paid under another's authority) and the meaning of 'wage', with holiday pay and social-security supplements excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"met werknemers: de leerlingen, alsook de personen, die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet doet geen afbreuk aan gunstiger bijzondere regelingen"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"Deze wet is niet van toepassing op de werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"het loon in geld waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever;"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"de in geld waardeerbare voordelen waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"moeten evenwel niet als loon worden beschouwd :"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"a) als vakantiegeld;"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de vergoedingen verschuldigd tengevolge van een arbeidsongeval of een beroepsziekte;"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de voordelen toegekend voor de verschillende takken van de sociale zekerheid;"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"<W 2020-12-24/08, art. 47, 032; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"Employers and workers, including apprentices and persons who work for pay under another person's authority other than under an employment contract.","evidenceIds":["e3","e4"]},"action":{"text":"The Act's protection applies to the 'wage': cash pay to which the worker is entitled from the employer under the employment, tips or service charges, and benefits valued in money at the employer's expense.","evidenceIds":["e3","e8","e9"]},"exceptions":[{"text":"Not wage for this Act: holiday pay, supplements to work-accident or occupational-disease compensation and supplements to social-security benefits paid directly or indirectly by the employer, and shares or profit premiums under the Act of 22 May 2001 (subject to a royal-decree exception for social-security supplements).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The Act does not apply to PWA workers, certain services under the Act of 18 July 2018 and association work under the Act of 24 December 2020 when those acts' conditions are met.","evidenceIds":["e6","e7"]},{"text":"More favourable special rules for categories of workers under other laws remain unaffected.","evidenceIds":["e5"]}],"timing":[{"text":"Act of 12 April 1965, in force 1 August 1965 per the Justel header.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-3bcb2e46fb15c55c31980f3d, p-76b530951cd02bd6b9601b7e, p-8028c64d5405b5cfab566411, p-cd63b65f0760819b5cfcb918.","The royal decrees extending or narrowing 'wage' (art. 2, second and fourth paragraphs) were not read.","For Flie: PC 124 temporary-unemployment supplements paid by the employer may be social-security supplements outside 'wage' for this Act; this was not analysed.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1bis, Art. 1, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19

- inputSha256: `e223905e828424dfe75d432fcc14e743f283c9667181f9cf090ce374c718bace`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-27c2e51343f7ce75089fcc09 (context), wage-protection-act-1965/p-cb9b98830cf8341554c19cd8 (cited), wage-protection-act-1965/p-d56a96736010119e27eedce0 (cited), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19","kind":"prohibition","title":"Wage Protection Act arts. 13 and 14: wages are paid so the worker need not travel on a rest day; cash is paid at or near the workplace and never in canteens, shops or places of entertainment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-cb9b98830cf8341554c19cd8","quote":"Het loon moet derwijze worden uitbetaald dat de werknemer zich niet tijdens een gewone rustdag moet verplaatsen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-d56a96736010119e27eedce0","quote":"De uitbetaling van hand tot hand moet, behoudens akkoord van partijen, gedaan worden op de plaats waar de arbeid wordt verricht of in de onmiddellijke nabijheid ervan."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-d56a96736010119e27eedce0","quote":"mag de uitbetaling in geen geval geschieden:"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-d56a96736010119e27eedce0","quote":"in een kantine, in een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht;"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-d56a96736010119e27eedce0","quote":"in vermaakgelegenheden;"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-d56a96736010119e27eedce0","quote":"Behalve voor de daarin te werk gestelde werknemers"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays wages in such a way that the worker does not have to travel on a normal rest day.","evidenceIds":["e1"]},"conditions":[{"text":"Hand-to-hand payment is made, unless the parties agree otherwise, at the place of work or in its immediate vicinity.","evidenceIds":["e2"]}],"exceptions":[{"text":"Never in a canteen, a place selling drinks, food or goods, a place of entertainment or adjoining premises, except for workers employed there.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-cb9b98830cf8341554c19cd8, p-d56a96736010119e27eedce0.","9 December 2026, archived texts: only relevant where cash payment is allowed under art. 5. The royal decree of 26 December 2015 (cash-wage-payment-royal-decree-2015-12-26, read; recorded in lk-c20d2f0c-a3dc-4076-8657-4621c6776516) makes a sectoral implicit agreement or custom count only after notification in the joint body and publication on the FOD WASO website; whether such a notice exists for PC 124 is not in the archive, so whether art. 14 has any practical application in construction stays open.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1965-08-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 13, Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538

- inputSha256: `3d870684f26c95f9f09c62329f8f41e4897ff328f0e7540ad609283b3b7dcf72`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-290dd9dc39ebb8138a69925a (context), wellbeing-at-work-code-2017/p-46964683efc83e029d17e7af (cited), wellbeing-at-work-code-2017/p-46c6a6a9a148e5a38eaf032f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538","kind":"obligation","title":"Workers must be able to consult the confidential person or psychosocial adviser during working hours (outside them only if a collective agreement or the work rules provide); the time counts as working time and travel costs are borne by the employer (Code art. I.3-10)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46964683efc83e029d17e7af","quote":"De werknemers moeten de mogelijkheid hebben om de vertrouwenspersoon of de preventieadviseur psychosociale aspecten te kunnen raadplegen tijdens de werkuren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46964683efc83e029d17e7af","quote":"beschouwd als arbeidstijd."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46964683efc83e029d17e7af","quote":"De verplaatsingskosten die werden gemaakt om zich te begeven naar de vertrouwenspersoon of de preventieadviseur psychosociale aspecten zijn ten laste van de werkgever, ongeacht het moment waarop de raadpleging plaatsvond."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46964683efc83e029d17e7af","quote":"indien dit wordt voorzien door een collectieve arbeidsovereenkomst of, bij ontstentenis, het arbeidsreglement."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Allow consultation during working hours, count the time spent as working time, and bear the travel costs whenever the consultation took place.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"If the normal working-time arrangement makes consultation during working hours impossible, it may take place outside them where a collective agreement or, failing that, the work rules provide for it; the time still counts as working time.","evidenceIds":["e4"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: such time and travel may appear in time records or expense claims; the reason for the absence from the site is confidential, so a neutral absence category would be needed. This is our design inference, not the text.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.3-10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5e1470a1-fe23-44cd-bae0-11b281316c46

- inputSha256: `aa942b24bff7393472f9d7df53e34472f5c7aff2af2db05b414d4611ffdf3e82`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-108b51f52b5063f881e7e644 (context), wage-protection-act-1965/p-d04329a96b6bf2b2952a2a03 (cited), wage-protection-act-1965/p-e27a51a10b6a5abb5dfa093c (cited), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e1470a1-fe23-44cd-bae0-11b281316c46","kind":"prohibition","title":"Wage Protection Act art. 3: the employer may not restrict in any way the worker's freedom to dispose of his wage as he sees fit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-d04329a96b6bf2b2952a2a03","quote":"Het is de werkgever verboden de vrijheid van de werknemer om naar goeddunken over zijn loon te beschikken, op enigerlei wijze te beperken."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-e27a51a10b6a5abb5dfa093c","quote":"De werknemer heeft recht op de betaling, door de werkgever, van het hem verschuldigde loon."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-e27a51a10b6a5abb5dfa093c","quote":"Dit recht op de betaling van het loon heeft betrekking op het loon, vooraleer de in artikel 23 bedoelde inhoudingen in mindering zijn gebracht."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-e27a51a10b6a5abb5dfa093c","quote":"<Ingevoegd bij W 2002-06-26/55, art. 81; Inwerkingtreding : 01-07-2005>"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May not restrict in any way the worker's freedom to dispose of his wage as he sees fit.","evidenceIds":["e1"]},"conditions":[{"text":"Context (art. 3bis): the worker is entitled to payment by the employer of the wage owed, counted before the art. 23 deductions.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-d04329a96b6bf2b2952a2a03, p-e27a51a10b6a5abb5dfa093c; p-e27a51a10b6a5abb5dfa093c is context.","Art. 3bis (p-e27a51a10b6a5abb5dfa093c) is context outside the package.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-07-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3bis, Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-73e1b533-c34c-4485-aa7c-d700c24a3066

- inputSha256: `1c0baa562ff2e6b22692c3c17096826abe90d82c0955874e82548d7a56854cae`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-a6ad5b1a05a36a780ab74d84 (context), welfare-act-1996/p-7dbe508e45f3314c9c6a2f61 (cited), welfare-act-1996/p-0bd94333ce3284fcebfb48f2 (cited), welfare-act-1996/p-ebc888c38b4239b980e04540 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73e1b533-c34c-4485-aa7c-d700c24a3066","kind":"financial","title":"Victims of violence, harassment or unwanted sexual behaviour at work may claim from the perpetrator either proven material and moral damage or a flat amount of three months' gross pay, six months where discrimination-related, by a person in authority or because of seriousness, capped by the work-accident pay ceiling (Welfare Act art. 32decies)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"is de dader van de feiten een schadevergoeding verschuldigd die, naar keuze van het slachtoffer, gelijk is aan :"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"een forfaitair bedrag dat overeenstemt met het brutoloon voor drie maanden."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"In de volgende gevallen wordt het bedrag verhoogd tot het brutoloon voor zes maanden :"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"wanneer de dader zich in een gezagsrelatie bevindt ten aanzien van het slachtoffer;"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"mag het bedrag van het loon vermeld in artikel 39 van de arbeidsongevallenwet van 10 april 1971, dat gedeeld wordt door twaalf, niet overschrijden."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"Het bruto maandloon van de zelfstandige wordt berekend door het bruto belastbaar beroepsinkomen"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"Al wie een belang kan aantonen kan voor [2 het bevoegde rechtscollege]2 een vordering tot schadevergoeding instellen."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"hetzij de werkelijk door het slachtoffer geleden schade. In dit geval moet het slachtoffer de omvang van de geleden schade bewijzen;"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"a) wanneer de gedragingen verband houden met een discriminatiegrond bedoeld in de wetten ter bestrijding van discriminatie;"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"c) omwille van de ernst van de feiten."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"kan niet worden toegekend aan andere dan de in artikel 2, "},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-7dbe508e45f3314c9c6a2f61","quote":"bedoelde personen die in contact komen met de werknemers bij de uitvoering van hun werk, wanneer zij handelen buiten het kader van hun beroepsactiviteit."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-0bd94333ce3284fcebfb48f2","quote":"<W 2023-04-07/29, art. 13, 045; Inwerkingtreding : 01-06-2023>"}],"actor":{"text":"The perpetrator of the facts, towards the victim; anyone with an interest may bring the action.","evidenceIds":["e1","e9"]},"action":{"text":"Pay, at the victim's choice, the damage actually suffered (to be proven) or a flat amount equal to three months' gross pay, raised to six months in the listed cases.","evidenceIds":["e2","e3","e10"]},"conditions":[{"text":"Six months apply when the conduct is linked to a discrimination ground, when the perpetrator is in a position of authority over the victim, or because of the seriousness of the facts.","evidenceIds":["e4","e11","e12"]}],"exceptions":[{"text":"A third party who is not a person under art. 2, § 1 but comes into contact with the workers in the course of their work, and who acts outside his own professional activity, cannot be awarded the flat amount (such a person can claim only proven damage).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The gross monthly pay used for the flat amount may not exceed the annual pay ceiling of art. 39 of the Work Accidents Act of 10 April 1971 divided by twelve; for a self-employed person it is the most recent taxable professional income divided by twelve.","evidenceIds":["e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The current ceiling under art. 39 of the Work Accidents Act is not in this source. The footnotes of § 1/1 are in the following passage of the same article (p-0bd94333ce3284fcebfb48f2): the bracketed text of § 1/1 was inserted by the Act of 28 March 2014 (in force 1 September 2014) and the words 'het bevoegde rechtscollege' by the Act of 7 April 2023 (in force 1 June 2023). Court remedy; Flie has no role beyond keeping records the company may need as evidence.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Related remedies, not conditions of the damages claim of § 1/1 (not quoted here): under § 2 the president of the labour court, at the request of the person who states that he or she is the victim or of the organisations named in art. 32duodecies, establishes the facts and orders the perpetrator to stop; under § 3 measures can be imposed on the employer to enforce the section. The flat amount of three months applies to the gross monthly pay, and the alternative six-month cases are a), b) or c)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-01","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 32decies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78f74d7f-d632-41a6-85af-c15f413ff009

- inputSha256: `24ebbe506ee6e3490bdd21a91288707b35e258effc34f0b3efa60dc729338c3f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9431969197b7494dcf29eb47 (context), wellbeing-at-work-code-2017/p-63ef3bb4b25786522038ba19 (cited), wellbeing-at-work-code-2017/p-a2ffa2118c7b2dfe71e0d9e0 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78f74d7f-d632-41a6-85af-c15f413ff009","kind":"obligation","title":"Code art. I.2-26: a worker who leaves his workstation or a danger zone in an unavoidable, serious and immediate danger may suffer no disadvantage and must be protected against unjustified adverse consequences, and informs the competent member of the hierarchical line and the internal service at once","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-63ef3bb4b25786522038ba19","quote":"Een werknemer die, in geval van een niet te vermijden, ernstig en onmiddellijk gevaar,"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-63ef3bb4b25786522038ba19","quote":"zijn werkpost of een gevaarlijke zone verlaat, mag daar geen nadeel van ondervinden en moet worden beschermd tegen alle ongerechtvaardigde nadelige gevolgen daarvan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-63ef3bb4b25786522038ba19","quote":"Hij stelt onmiddellijk het bevoegde lid van de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-63ef3bb4b25786522038ba19","quote":"en de interne dienst hiervan in kennis."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The worker who leaves (protected, and bound to give notice). The text states the protection passively and names no debtor; the employer is the party who would have to refrain from or prevent disadvantage, which the text does not say in terms.","evidenceIds":["e1","e2"]},"action":{"text":"A worker who leaves his workstation or a danger zone in an unavoidable, serious and immediate danger may suffer no disadvantage from it and must be protected against unjustified adverse consequences; he informs the competent member of the hierarchical line and the internal service.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The danger is unavoidable, serious and immediate and the worker leaves his workstation or a danger zone.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The worker informs the competent member of the hierarchical line and the internal service immediately; the notice goes to both.","evidenceIds":["e3","e4"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Split from lk-09f4cb19-8b34-4711-95a8-30fc9262e2cb (Code arts. I.2-25 and I.2-26 combined) after two independent reviews recommended one proposition per article: art. I.2-25 (employer ensures the worker can take measures) is lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad. Art. I.2-26 states no rash-or-gross-fault exception; it protects against unjustified adverse consequences. 'Supervisor' is shorthand for the competent member of the hierarchical line.","Relevance to Flie: leaving a site for a serious danger should not be treated as unjustified absence in time records; a worker check-out note could serve as the immediate notice only if the company organises it that way. Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09f4cb19-8b34-4711-95a8-30fc9262e2cb","evidenceIds":["e1","e2","e3","e4"],"note":"Art. I.2-26 part of the compound original; the quotes come from the same passage as the original's evidence e3, e6 and e7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.2-26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-79fb9466-be53-4844-bf4d-8cd297f01657

- inputSha256: `6255f70c990847dc6152165476ecc913ea5fbf0c7c9499a99ce72d0f0febf309`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-1db3c3d98a6293750a5dd983 (context), wage-protection-act-1965/p-9b60b0cb5a9bb563c4311a5a (cited), wage-protection-act-1965/p-27c2e51343f7ce75089fcc09 (cited), wage-protection-act-1965/p-cb9b98830cf8341554c19cd8 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79fb9466-be53-4844-bf4d-8cd297f01657","kind":"deadline","title":"Wage Protection Act art. 11: when employment ends, the remaining wage is paid without delay and at the latest on the first regular pay day after the end","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-27c2e51343f7ce75089fcc09","quote":"De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"<W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage still owed without delay when the employment ends.","evidenceIds":["e1"]},"conditions":[{"text":"At the worker's request payment goes through the post office or a bank, without deducting charges.","evidenceIds":["e2","e3"]},{"text":"Context (art. 12): a final-settlement receipt given by the worker is only a receipt and waives no rights.","evidenceIds":["e4"]}],"timing":[{"text":"At the latest on the first pay day following the date the employment ends.","evidenceIds":["e1"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-27c2e51343f7ce75089fcc09, p-9b60b0cb5a9bb563c4311a5a; p-27c2e51343f7ce75089fcc09 is context.","Art. 12 (p-27c2e51343f7ce75089fcc09) is context.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-10-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 11, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0

- inputSha256: `f936a7cf5a54679b945fbade46f49a8ad7e0b3d82e83b1f9831767fbebd95017`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b12075effa657f2c5dd53207 (cited), wellbeing-at-work-code-2017/p-ece96dffae6f05f9b430b78f (cited), wellbeing-at-work-code-2017/p-b57b3a900cd2c2a0c40b96af (cited), wellbeing-at-work-code-2017/p-6c6bd9534bb1a7399d8c0c5d (context), wellbeing-at-work-code-2017/p-d88de9cb7024fc39b5582b97 (cited), wellbeing-at-work-code-2017/p-2e7d44936de778a00d4429ea (context), wellbeing-at-work-code-2017/p-a33e5c879520f16e42840ea6 (context), wellbeing-at-work-code-2017/p-67161068c8cbe7479fdfc216 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0","kind":"deadline","title":"On a formal psychosocial request of a mainly collective nature, the employer is informed of the risk situation without the requester's identity, consults the Committee or union delegation, and gives a reasoned written decision within three months (six with a specific risk analysis) (Code arts. I.3-13, I.3-17 to I.3-19)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"De werkgever neemt een beslissing betreffende de gevolgen die hij aan het verzoek geeft."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij vraagt hun advies over de wijze waarop het verzoek zal behandeld worden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"die uitsluitend anonieme gegevens bevatten;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d88de9cb7024fc39b5582b97","quote":"Het verzoek tot formele psychosociale interventie houdt in dat de werknemer aan de werkgever vraagt om de gepaste collectieve en individuele maatregelen te nemen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van de risicosituatie die beschreven werd door de verzoeker zonder de identiteit van de verzoeker mee te delen;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"Binnen een termijn van maximum 3 maanden vanaf de mededeling bedoeld in artikel I.3-17, deelt de werkgever schriftelijk zijn gemotiveerde beslissing mee"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"mag deze termijn verlengd worden met maximum 3 maanden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"De werkgever voert zo snel mogelijk de maatregelen uit die hij beslist heeft te nemen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57b3a900cd2c2a0c40b96af","quote":"Binnen een termijn van maximum 3 maanden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b12075effa657f2c5dd53207","quote":"van het feit dat een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter werd ingediend;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"of een vakbondsafvaardiging bestaat, neemt de werkgever een beslissing overeenkomstig de volgende procedure :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij deelt het document bedoeld in artikel I.3-17, 1"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ece96dffae6f05f9b430b78f","quote":"hij vraagt hun advies over de gevolgen die aan het verzoek worden gegeven."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer receiving notice of a formal psychosocial intervention request with a mainly collective character.","evidenceIds":["e1","e11"]},"action":{"text":"Decide on the follow-up of the request; where a Committee or union delegation exists, give it the document describing the risk situation, ask its advice on how the request will be handled and on the follow-up, and share results of any specific risk analysis containing only anonymous data.","evidenceIds":["e2","e3","e12","e13","e14"]},"conditions":[{"text":"A formal request asks the employer to take appropriate collective and individual measures based on an analysis and the adviser's proposals; the adviser informs the employer of the risk situation without the requester's identity and of the date by which the employer must decide.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Within at most three months of the adviser's notice the employer gives its reasoned decision in writing to the adviser, the head of the internal service where the adviser is external, and the Committee or union delegation; extendable by at most three months when it carries out a specific risk analysis; measures decided are carried out as soon as possible.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"Three months, plus at most three months with a specific risk analysis.","evidenceIds":["e10","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.3-19 was read as context outside the package. Requests concerning violence or harassment follow other subsections (art. I.3-13, § 2) not read here. Arts. I.3-14 (mandatory interview within ten calendar days), I.3-24 (content of the adviser's opinion) and I.3-31 (adviser's individual file) were read and not proposed: they bind the adviser, not the company.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e15"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.3-18, Art. I.3-13, Art. I.3-17, Art. I.3-19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-94396d73-d772-4f24-80c5-d89f938bab5a

- inputSha256: `6807ea302f691ca05a39b04ea794250a0654989e88bfaa813eb04ae50a483322`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-39d0d6820583596981ad297f (context), wage-protection-act-1965/p-22343d68d3e75b7ac8e3811e (cited), wage-protection-act-1965/p-31e7c9571f21f9d0ae9f951d (cited), wage-protection-act-1965/p-e34ea3dbf9bf6a18984deb67 (cited), wage-protection-act-1965/p-0825a276545db2d160f51212 (context), wage-protection-act-1965/p-884bfd70ec0612316e6a6395 (cited), wage-protection-act-1965/p-433d4c863fb9dd2bd1537b1d (cited), wage-protection-act-1965/p-477ee77ee1ebe7f5952ea077 (context), wage-protection-act-1965/p-08cfdeda32c2e168b23f75e1 (cited), wage-protection-act-1965/p-d547d9837a930b09b7cb8436 (context), joint-liability-construction-royal-decree-2013-08-17/p-434a30c22d22821c1eb07926 (context), joint-liability-construction-royal-decree-2013-08-17/p-120f6559aab1deded16c9559 (cited), joint-liability-construction-royal-decree-2013-08-17/p-d9f7cc291904d3bd1a2dce65 (cited), joint-liability-construction-royal-decree-2013-08-17/p-da27e6aa3bdbf33fe16372f8 (cited), joint-liability-construction-royal-decree-2013-08-17/p-2fc8f4ce92b65fa1747b88b6 (cited), joint-liability-construction-royal-decree-2013-08-17/p-8aa2b635b43ec2060672ff7c (context), joint-liability-construction-royal-decree-2013-08-17/p-00f67f60fe9ea0b1d7dcd3a6 (context), joint-liability-construction-royal-decree-2013-08-17/p-5b4d24ed97a4e2b2c0e96332 (cited), joint-liability-construction-royal-decree-2013-08-17/p-515dc08a8c6c9ccecd28a31a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94396d73-d772-4f24-80c5-d89f938bab5a","kind":"obligation","title":"Wage Protection Act arts. 35/1 to 35/3 and 35/5: after an inspection notice of serious late wage payment, principals and contractors become jointly liable for the wages of the subcontractor's workers for up to one year","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"activiteiten : de werken of diensten bepaald door de Koning"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"verschuldigde loon : het loon dat eisbaar is geworden sinds de aanvang van de periode van hoofdelijke aansprakelijkheid"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de be"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"De opdrachtgevers, aannemers en onderaannemers die voor de in artikel 35/1,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"op zwaarwichtige wijze tekortschieten in hun verplichting om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"hoofdelijk aansprakelijk voor de betaling van het loon aan de betrokken werknemers."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"gehouden is om onverwijld over te gaan tot betaling aan de betrokken werknemers"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"wanneer hij hiertoe door middel van een aangetekend schrijven wordt aangemaand"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"Indien de hoofdelijke aansprakelijke bewijst dat de betrokken werknemer geen prestaties heeft geleverd"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"Deze periode vangt aan na het verstrijken van 14 werkdagen na de kennisgeving en kan niet langer zijn dan "},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"laat uitvoeren.]1"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in artikel 35/1 vermelde activiteiten uitsluitend voor priv"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-433d4c863fb9dd2bd1537b1d","quote":"Vanaf de vijfde werkdag na verzending van de aanmaning zijn de in artikel 10 van deze wet bedoelde intresten verschuldigd.]1"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid van de rechtstreekse contractant in geval van activiteiten in de bouwsector bedoeld in artikel 35/6/3 uitsluitend geregeld door deze afdeling."},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"dan heeft de hoofdelijke aansprakelijkheid enkel betrekking op het niet betaalde gedeelte van het verschuldigd loon dat overeenstemt met de prestaties geleverd in het raam van de activiteiten die hij"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"van een percentage van een door de Koning bepaald minimumloon."},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"dan heeft de hoofdelijke aansprakelijkheid slechts betrekking op het met deze prestaties overeenstemmend niet-betaalde gedeelte van het verschuldigd loon."},{"id":"e18","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-120f6559aab1deded16c9559","quote":"zijn de werken of diensten die zijn vermeld in het koninklijk besluit dat de bevoegdheid regelt van het Paritair Comit"},{"id":"e19","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-d9f7cc291904d3bd1a2dce65","quote":"recht heeft op basis van de collectieve arbeidsovereenkomst gesloten in het paritair comit"},{"id":"e20","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-da27e6aa3bdbf33fe16372f8","quote":"jaar voorafgaand aan de kennisgeving bedoeld in artikel 49/1 van het Sociaal Strafwetboek, zonder echter verder te kunnen teruggaan dan de aanvang van de werken"},{"id":"e21","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-2fc8f4ce92b65fa1747b88b6","quote":"Dit besluit treedt in werking op 1 september 2013."},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-433d4c863fb9dd2bd1537b1d","quote":"<Ingevoegd bij W 2016-12-11/03, art. 12, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e24","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"<Ingevoegd bij W 2012-03-29/08, art. 67, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e25","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"<Ingevoegd bij W 2012-03-29/08, art. 68, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e26","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"<Ingevoegd bij W 2012-03-29/08, art. 69, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e27","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"<W 2013-02-11/13, art. 19, 023; Inwerkingtreding : 04-03-2013>"},{"id":"e28","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-5b4d24ed97a4e2b2c0e96332","quote":"Inwerkingtreding : 1 september 2013"}],"actor":{"text":"Principals, contractors and subcontractors that use contractors for activities designated by the King.","evidenceIds":["e1","e4"]},"action":{"text":"Become jointly and severally liable for paying the wages of the workers of a contractor or later subcontractor, after the inspection notifies them in writing that this contractor seriously fails to pay wages on time; they must pay without delay when summoned by registered letter by a worker or the inspection.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"The wage owed is the wage payable since the liability period started, excluding termination indemnities. When a worker summons the liable party, liability covers the unpaid part of that wage, unless the liable party proves that the worker's time on its activities was limited to a definite number of hours (then only the corresponding part) or that the worker did not work on its activities at all (then no liability for that worker).","evidenceIds":["e2","e3","e17","e9"]},{"text":"Context (art. 35/6): from the fifth working day after the summons, statutory interest runs.","evidenceIds":["e13"]},{"text":"When the inspection summons the liable party, liability covers only the unpaid wage that corresponds to work done within the activities the liable party has carried out; where that work cannot be established, it covers, for each worker on the list sent with the summons, a percentage of a minimum wage set by the King, equal to the share of those activities in the employer's turnover over a reference period set by the King.","evidenceIds":["e15","e16"]},{"text":"For construction, the royal decree of 17 August 2013 (saved as joint-liability-construction-royal-decree-2013-08-17) designates as activities under art. 35/1, § 1, 1° the works or services listed in the royal decree that sets the competence of the Joint Committee for Construction (PC 124). For art. 35/3, § 3, second paragraph it sets the minimum wage as the wage the worker is entitled to under the collective agreement of his joint committee or subcommittee, and the reference period as one year before the notice of art. 49/1 of the Social Criminal Code, not going back beyond the start of the works the liable party had carried out, directly or through intermediate contractors or subcontractors.","evidenceIds":["e18","e19","e20"]}],"exceptions":[{"text":"Not applicable to a natural-person principal who has the activities carried out solely for private purposes.","evidenceIds":["e11","e12"]},{"text":"For direct contractors in construction, section 1/1 (arts. 35/6/1 to 35/6/5) governs exclusively instead.","evidenceIds":["e14"]}],"timing":[{"text":"The liability period, set in the inspection's notice, starts 14 working days after the notice and lasts at most one year.","evidenceIds":["e10"]},{"text":"The royal decree of 17 August 2013 for construction is in force from 1 September 2013.","evidenceIds":["e21"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-08cfdeda32c2e168b23f75e1, p-22343d68d3e75b7ac8e3811e, p-31e7c9571f21f9d0ae9f951d, p-433d4c863fb9dd2bd1537b1d, p-884bfd70ec0612316e6a6395, p-e34ea3dbf9bf6a18984deb67; p-433d4c863fb9dd2bd1537b1d is context.","The construction decree of 17 August 2013 was read in the follow-up of 9 December 2026; the extraction garbles the word before 'jaar' in its art. 3, which the saved file gives as 'één'. Justel lists further decrees of the same date for other sectors (guarding, electricity, upholstery and woodworking, metal, agriculture, cleaning); they are not archived and were not read. Art. 35/6 (p-433d4c863fb9dd2bd1537b1d) is context.","Related: lk-10096441-f577-4486-884b-4d409f9979d0 (subcontracting-chain scope from the Act of 15 May 2024).","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The provisions were inserted by the Act of 29 March 2012 with effect from 16 April 2012 (Justel footnotes). Later amendments of the 2013 decree were not checked; the saved Justel page shows none."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 35/6, Art. 35/6/2, Art. 35/1, Art. 35/2, Art. 35/3, Art. 35/5, Art. 1, Art. 2, Art. 3, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1

- inputSha256: `ec5a44a2d78813645ed5770663d78d0db502ea8ff1298181704a09ff464a0512`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-7539432177eda8ac7b5ef42b (context), welfare-act-1996/p-6b449466999ad29f987c99da (cited), welfare-act-1996/p-365f8754641cfcfdd8c6a963 (cited), welfare-act-1996/p-31dc5e51323b004ac8ffea5e (context), wellbeing-at-work-code-2017/p-dbd901170bab64007c05aeb9 (context), wellbeing-at-work-code-2017/p-acca2cf99fb93fa57f759c1e (cited), wellbeing-at-work-code-2017/p-9e7e42fc674cb5de7ebdb21e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1","kind":"threshold","title":"Employers with fewer than 50 workers must use an external service's prevention adviser specialised in psychosocial aspects; a confidential person is mandatory from 50 workers (or below 50 on request of all union delegates or all workers) and at least one confidential person must belong to the employer's own staff from 50 workers, or from 20 workers when the adviser is external; managers may hold neither role (Welfare Act art. 32sexies; Code art. I.3-62)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De werkgever beslist, overeenkomstig de bepalingen vastgesteld in uitvoering van hoofdstuk VI, of de opdrachten die in dit hoofdstuk aan de preventieadviseur worden toegewezen"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"na het voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het comit"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De werkgever duidt"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"of indien de werkgever minder dan 50 werknemers tewerkstelt, doet de werkgever een beroep op een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"de werkgever 50 of meer werknemers tewerkstelt;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"de werkgever 20 of meer werknemers tewerkstelt en een beroep doet op een preventieadviseur van een externe dienst voor preventie en bescherming op het werk."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De personen die deel uitmaken van het leidinggevend personeel mogen de functie van gespecialiseerd preventieadviseur niet uitoefenen."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"De personen die deel uitmaken van het leidinggevend personeel mogen evenmin de functie van vertrouwenspersoon uitoefenen."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"De vertrouwenspersonen oefenen hun functie volledig autonoom uit en mogen geen nadeel ondervinden van hun activiteiten als vertrouwenspersoon."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"In afwijking van het eerste lid is deze aanduiding niet verplicht voor de werkgever die minder dan 50 werknemers tewerkstelt, tenzij alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hierom verzoeken."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-6b449466999ad29f987c99da","quote":"of meerdere vertrouwenspersonen aan, na het voorafgaand akkoord van alle leden-vertegenwoordigers van de personeelsleden binnen het Comit"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-365f8754641cfcfdd8c6a963","quote":"<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Entrust the psychosocial prevention adviser tasks to the internal service (with prior agreement of all worker representatives in the Committee) or to an external service; designate one or more confidential persons with the prior agreement of all worker representatives in the Committee.","evidenceIds":["e2","e3","e15"]},"conditions":[{"text":"An employer with fewer than 50 workers, or without agreement after the official's advice, uses a specialised prevention adviser of an external service.","evidenceIds":["e4"]},{"text":"At least one confidential person belongs to the employer's staff if the employer has 50 or more workers, or 20 or more workers and uses an external prevention adviser.","evidenceIds":["e5","e6"]},{"text":"Members of the managing staff may not act as specialised prevention adviser or as confidential person; the confidential person acts fully autonomously and may suffer no disadvantage.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Below 50 workers designating a confidential person is not mandatory unless all union delegates, or failing a delegation all workers, ask for it.","evidenceIds":["e10"]},{"text":"If no confidential person is designated, the prevention adviser heading the internal service performs the confidential person's information tasks, except in firms under 20 workers where the employer is the prevention adviser, or where the person concerned or all union delegates (or all workers) disagree.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The confidential-person thresholds result from the Act of 5 November 2023, in force 1 December 2023; Code art. I.3-62 from the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Thresholds: fewer than 50 workers (external psychosocial adviser; confidential person optional); 50 or more (internal confidential person); 20 or more with an external adviser (internal confidential person).","evidenceIds":["e5","e4","e6","e10"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'De werkgever duidt' is followed in the extraction by a U+FFFD sequence for 'één'. How workers are counted for these thresholds is not stated here. Flie could show the company's designated confidential person and adviser to workers, but holds no legal role in the designation.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.3-62, Art. 32sexies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a58aed83-7576-405c-b20f-2c0df588857d

- inputSha256: `f9ce275367fd169c51169a490b89050c317ce56313336ba5eb1eaea88416cc75`
- dependencyDigests: `{"lk-cb7b792b-8b19-403b-86ea-b9e0d5297994": "4ca1ca9e8df687e142cf71197cbf7d0cf9a6cca2a9636787c81002583c47de00"}`
- passages: wellbeing-at-work-code-2017/p-316f0d4194ac211760e1c1a2 (context), wellbeing-at-work-code-2017/p-7653e162771f7c3918b41c78 (cited), wellbeing-at-work-code-2017/p-319475e52cbc181e01660161 (context), employment-contracts-act-1978/p-978a5b95cc3e44127acf5126 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (cited), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a58aed83-7576-405c-b20f-2c0df588857d","kind":"deadline","title":"For a worker incapacitated for at least six months without interruption, the employer or worker may have the occupational physician check whether it is definitively impossible to do the agreed work (Employment Contracts Act art. 34); the examination is at the earliest 10 calendar days after notice and the finding is sent by registered mail within 3 months (Code art. I.4-82/1)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"gaat de preventieadviseur-arbeidsarts op vraag van de werkgever of van de werknemer na of het voor de werknemer die sinds minstens [2 6]2 maanden ononderbroken arbeidsongeschikt is"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"nodigt hij de werknemer uit voor een onderzoek dat ten vroegste 10 kalenderdagen na de kennisgeving plaatsheeft"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"zijn vaststelling aan de werkgever en aan de werknemer door middel van een aangetekende zending"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"Als de werknemer 3 keer niet ingaat op de uitnodiging van de preventieadviseur-arbeidsarts in een periode van 3 maanden"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"kan hij uiterlijk binnen 7 kalenderdagen na ontvangst van de vaststelling"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"uiterlijk binnen 30 kalenderdagen na ontvangst van de vraag van de werknemer"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"uiterlijk binnen een termijn van 3 maanden na ontvangst van de kennisgeving"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"<KB 2025-12-17/05, art. 14, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"ten vroegste 10 kalenderdagen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"De uitnodiging van de preventieadviseur-arbeidsarts maakt melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, deelt de preventieadviseur-arbeidsarts dit mee aan de werkgever."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7653e162771f7c3918b41c78","quote":"<KB 2025-12-17/05, art. 14, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-b7f0f1e0981122290032a7cc","quote":"<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The employer or the worker, who asks; the occupational physician, who decides.","evidenceIds":["e1"]},"action":{"text":"On notice of the intention, the physician invites the worker for an examination, mentions the right to assistance by the union delegation, and sends the finding to employer and worker by registered mail.","evidenceIds":["e2","e3","e10"]},"conditions":[{"text":"Under Employment Contracts Act art. 34 § 1, the procedure can only be started after at least six months of uninterrupted incapacity and only if no reintegration pathway under the Code is running for the worker; an effective resumption of work interrupts the six months unless the worker becomes incapacitated again within the first fourteen days of that resumption.","evidenceIds":["e12","e13"]},{"text":"If the worker does not respond 3 times within 3 months, with at least 14 calendar days between invitations, the physician informs the employer.","evidenceIds":["e4","e11"]},{"text":"A worker who said he did not want adapted work examined may ask for it by registered mail within 7 calendar days of the finding; the physician then gives the conditions within 30 calendar days.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The finding is delivered as soon as possible and at the latest within 3 months of receiving the notice; six-month threshold from the royal decree of 17 December 2025, in force 1 January 2026.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Six months' uninterrupted incapacity; 10 calendar days; 3 months; 7 and 30 calendar days.","evidenceIds":["e9","e1","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The package passage is labelled mechanically 'Art. I.4'; it is art. I.4-82/1. Art. 34 of the Employment Contracts Act is covered by lk-cb7b792b-*; this proposition records only the Code procedure. Whether footnote 2 is the source of the figure 6 was read from the bracket '[2 6]2'. Dismissal decisions are outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added the art. 34 § 1 prerequisites of the Employment Contracts Act (no reintegration pathway running; resumption within fourteen days does not interrupt the six months; evidence e12, e13, read in employment-contracts-act-1978) as a condition and a DEPENDS_ON edge to lk-cb7b792b-8b19-403b-86ea-b9e0d5297994; schema set to 1.2.0 for the edge."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7b792b-8b19-403b-86ea-b9e0d5297994","evidenceIds":["e1","e12"],"note":"Code art. I.4-82/1 § 1 applies 'in toepassing van artikel 34' of the Employment Contracts Act; the prerequisites of art. 34 § 1 (six months' uninterrupted incapacity, no running reintegration pathway) are recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4, Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d25ed986-3f29-4f31-ada0-393503b38526

- inputSha256: `390bc7ae2fd4777a3599bee71d87f390e3773c9f4922994aeff4b357c71b2d30`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c3c119bf2613f85f5adfefef (context), wellbeing-at-work-code-2017/p-816e19a7d111cd8fe662f3ea (cited), wellbeing-at-work-code-2017/p-de024a1eed39250cea4b374f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d25ed986-3f29-4f31-ada0-393503b38526","kind":"obligation","title":"A psychosocial risk analysis of a specific work situation where a danger was found must be carried out when a member of the hierarchical line or at least one third of the worker representatives in the Committee ask for it, with worker participation and anonymity (Code art. I.3-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-816e19a7d111cd8fe662f3ea","quote":"Ze wordt uitgevoerd door de werkgever met medewerking van de werknemers."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-816e19a7d111cd8fe662f3ea","quote":"De werkgever betrekt er de preventieadviseur psychosociale aspecten bij wanneer hij deel uitmaakt van de interne dienst."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-816e19a7d111cd8fe662f3ea","quote":"Deze risicoanalyse moet worden uitgevoerd wanneer een lid van de hi"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-816e19a7d111cd8fe662f3ea","quote":"moeten de werknemers de mogelijkheid hebben informatie op een anonieme wijze mee te delen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-816e19a7d111cd8fe662f3ea","quote":"deelt hij aan de werkgever slechts de anonieme gegevens mee die voortvloeien uit de gesprekken met de werknemers."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Carry out a risk analysis of the specific work situation, involving the internal psychosocial adviser (or the external one when the situation's complexity requires it).","evidenceIds":["e2"]},"conditions":[{"text":"Mandatory when a member of the hierarchical line or at least one third of the worker representatives in the Committee ask for it.","evidenceIds":["e3"]},{"text":"Without the adviser, workers must be able to give information anonymously; with the adviser, he passes only anonymous data from the interviews to the employer.","evidenceIds":["e4","e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The quote for the trigger stops at the U+FFFD in 'hiërarchische'; the rest of the sentence ('...rarchische lijn of ten minste één derde van de werknemersvertegenwoordigers in het Comité hierom vragen') was read in the passage. Not a Flie feature; recorded for completeness of the psychosocial chain.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.3-4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad

- inputSha256: `54eefd0c35f97f9ad2c295f68d7cfcf42d91bddce1a3911c67b932570fee34d8`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-252f175dc37249be3e81a82a (context), wellbeing-at-work-code-2017/p-9431969197b7494dcf29eb47 (cited), wellbeing-at-work-code-2017/p-63ef3bb4b25786522038ba19 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad","kind":"obligation","title":"Code art. I.2-25: in a serious and immediate danger the employer ensures that a worker who cannot reach the competent member of the hierarchical line or the internal service can take the necessary appropriate measures, within his technical knowledge and means, without disadvantage unless he acted rashly or committed a gross fault","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9431969197b7494dcf29eb47","quote":"De werkgever zorgt ervoor dat elke werknemer, wanneer een ernstig en onmiddellijk gevaar voor zijn eigen veiligheid of die van anderen dreigt"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9431969197b7494dcf29eb47","quote":"de nodige passende maatregelen kan nemen om de gevolgen van een dergelijk gevaar te voorkomen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9431969197b7494dcf29eb47","quote":"het onmogelijk is contact op te nemen met het bevoegde lid van de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9431969197b7494dcf29eb47","quote":"en rekening houdend met zijn technische kennis en middelen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9431969197b7494dcf29eb47","quote":"Zijn optreden mag dan voor hem geen enkel nadeel met zich brengen, tenzij hij ondoordacht heeft gehandeld of een zware fout heeft begaan."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer, who must ensure that each worker can act; the protected person is the worker facing the danger.","evidenceIds":["e1"]},"action":{"text":"Ensure that each worker can take the necessary appropriate measures to prevent the consequences of the danger.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A serious and immediate danger threatens the worker's own safety or that of others.","evidenceIds":["e1"]},{"text":"It is impossible to contact the competent member of the hierarchical line or the internal service.","evidenceIds":["e3"]},{"text":"The measures are those the worker can take given his technical knowledge and means.","evidenceIds":["e4"]}],"exceptions":[{"text":"The worker's action may bring him no disadvantage, unless he acted rashly or committed a gross fault.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Split from lk-09f4cb19-8b34-4711-95a8-30fc9262e2cb (Code arts. I.2-25 and I.2-26 combined) after two independent reviews recommended one proposition per article: art. I.2-26 (worker who leaves a workstation or danger zone) is lk-78f74d7f-d632-41a6-85af-c15f413ff009. The rash-or-gross-fault exception belongs to art. I.2-25 only.","Relevance to Flie: a worker's emergency measures during a serious and immediate danger should not be recorded as a fault in time records; Flie holds no safety procedure. Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09f4cb19-8b34-4711-95a8-30fc9262e2cb","evidenceIds":["e1","e2","e3","e5"],"note":"Art. I.2-25 part of the compound original; the quotes come from the same passage as the original's evidence e1, e2, e4 and e5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. I.2-25."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### wage-protection-act-1965 p-703d214a04f4b17b473f04c5 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-142913a9-0634-4aa3-a4e1-80164f887643)

```text
Art. 31. In geval van verzet roept de overnemer de overdrager bij aangetekende brief, toegezonden door een deurwaarder, voor de vrederechter van het kanton van de woonplaats van de overdrager, ten einde de overdracht te horen bekrachtigen.
De vrederechter beslist in laatste aanleg, ongeacht het bedrag van de overdracht. Bij bekrachtiging kan de overdracht door de gecedeerde schuldenaar worden uitgevoerd op eenvoudige kennisgeving die hem door de griffier wordt gedaan binnen vijf dagen te rekenen van het vonnis.
```

### wage-protection-act-1965 p-1251dd991f9396df77d8b6ff (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-142913a9-0634-4aa3-a4e1-80164f887643)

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

### wage-protection-act-1965 p-e754293551c4721f3e247df9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-142913a9-0634-4aa3-a4e1-80164f887643)

```text
Art. 33. Wanneer de dienstbetrekking van de overdrager eindigt voordat de inhoudingen het bedrag van de overdracht hebben bereikt of wanneer het bedrag van de overdracht is bereikt, bezorgt de gecedeerde schuldenaar een staat van de periodieke inhoudingen en het totale bedrag aan de overdrager.
```

### wage-protection-act-1965 p-b09b01a7dbd107609bf7238d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-142913a9-0634-4aa3-a4e1-80164f887643)

```text
Art. 34.<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> Onverminderd het tweede lid en artikel 34bis, is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld.
Op straffe van procedurele nietigheid van de overdracht vermeldt de authentieke akte dat de overdrager door de notaris in kennis is gesteld van het vermeerderingsmechanisme voor kind ten laste en dat hij bevestigt van deze laatste het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie te hebben ontvangen.
```

### wage-protection-act-1965 p-9dd0517f45301911b01584a9 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-142913a9-0634-4aa3-a4e1-80164f887643)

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

### economic-law-code-2013 p-8eeeeb9569b932379926f1bc (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.147/16.[1 Wanneer een overschrijding, die een hypothecair krediet met een roerende bestemming uitmaakt, minstens 1 250 euro bedraagt en langer dan een maand aanhoudt, brengt de kredietgever onverwijld de consument, [3 op papier of op de door de consument gekozen en in de overeenkomst tot het openen van een betaalrekening gespecificeerde duurzame gegevensdrager]3, op de hoogte van :
1� de overschrijding;
2� het [3 betreffende]3 bedrag;
3� [3 de debetrentevoet;]3
[3 4� de toepasselijke boetes, kosten of nalatigheidsinteresten bij wanbetaling;
5� de terugbetalingsdatum.]3
De Koning kan dit bedrag wijzigen. [3 Tot zolang de informatie bedoeld in het eerste lid niet wordt verstrekt, kan de kredietgever op het bedrag van de overschrijding]3 slechts de laatst toegepaste debetrentevoet toepassen, met uitsluiting van iedere boete, vergoeding of verwijlintrest.
[3 Indien de overschrijding bij het verstrijken van een termijn van drie maanden vanaf haar ontstaan niet is aangezuiverd, schort de kredietgever de kredietopnemingen op de betaalrekening op en stelt hij een einde aan de kredietovereenkomst en, in voorkomend geval, sluit hij bij wege van schuldvernieuwing een ander soort kredietovereenkomst en dit met eerbiediging van alle bepalingen van dit boek.]3]1
[3 Bovendien biedt de kredietgever, in geval van regelmatige overschrijding, de consument adviesdiensten aan, indien beschikbaar, en verwijst hij de consument kosteloos door naar schuldadviesdiensten.
De kredietgever stelt de consument op overeengekomen wijze in kennis wanneer de overschrijding niet langer wordt toegestaan, en wel ten minste dertig dagen v��r de dag waarop de feitelijke opzegging van de overschrijding van kracht wordt.
Wanneer de overschrijding wordt opgezegd, biedt de kredietgever de consument de mogelijkheid, voordat de tenuitvoerleggingsprocedure is ingeleid, om zonder extra kosten het daadwerkelijk opgenomen bedrag terug te betalen. Een dergelijke terugbetaling gebeurt in twaalf gelijke maandelijkse termijnen, tenzij de consument ervoor kiest eerder af te lossen, tegen de debetrentevoet die van toepassing is op de overschrijding.]3
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2026-07-20/06, art. 52, 149; Inwerkingtreding : 20-11-2026>
Afdeling 7. - [1 Overdracht van de kredietovereenkomst en van de vorderingen die voortvloeien uit deze overeenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/17.[1 Onverminderd de toepassing van [2 de artikelen 5.218 tot 5.220]2 van het Burgerlijk Wetboek kan een hypothecair krediet [3 ...]3 [4 met roerende bestemming]4 of de schuldvordering uit deze kredietovereenkomst slechts worden overgedragen aan, of, na indeplaatsstelling slechts worden verworven door een op grond van dit boek vergunninghoudende of geregistreerde kredietgever, dan wel overgedragen worden aan of verworven worden door de Bank, het Beschermingsfonds voor deposito's en financi�le instrumenten, de kredietverzekeraars, de mobiliseringsinstellingen in de zin van artikel 2 van de wet van 3 augustus 2012 betreffende diverse maatregelen ter vergemakkelijking van de mobilisering van schuldvorderingen in de financi�le sector of andere daartoe door de Koning aangewezen personen.]1
----------
```

### economic-law-code-2013 p-cb16d4a007723d7052d80e64 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2022-04-28/25, art. 19, 118; Inwerkingtreding : 01-01-2023>
(3)<W 2024-12-20/49, art. 44, 139; Inwerkingtreding : 24-01-2025>
(4)<W 2026-07-20/06, art. 53, 149; Inwerkingtreding : 20-11-2026>
Art. VII.147/18.[1 Onverminderd het bepaalde in artikel VII.147/17 kan, bij een hypothecair krediet [2 ...]2, de overdracht of de indeplaatsstelling aan de consument niet worden tegengeworpen dan nadat hem hiervan bij een aangetekende zending kennis is gegeven, behalve wanneer de onmiddellijke overdracht of indeplaatsstelling uitdrukkelijk is bepaald in het contract, en wanneer de identiteit van de overnemer of van de indeplaatsgestelde in de kredietovereenkomst is vermeld. Deze kennisgeving is niet verplicht wanneer de oorspronkelijke kredietgever, in overleg met de nieuwe houder van de schuldvordering, tegenover de consument het krediet verder beheert.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2024-12-20/49, art. 45, 139; Inwerkingtreding : 24-01-2025>
Art. VII.147/19.[1 Bij overdracht van of indeplaatsstelling voor de vordering uit een hypothecair krediet [2 ...]2 behoudt de consument tegenover de overnemer of de indeplaatsgestelde schuldeiser de verweermiddelen, het beroep op de schuldvergelijking inbegrepen, die hij de overdrager of de indeplaatssteller kan tegenwerpen. Elk hiermee strijdig beding wordt voor niet geschreven gehouden.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2024-12-20/49, art. 46, 139; Inwerkingtreding : 24-01-2025>
Afdeling 8. [1 - Respijtmaatregelen en niet-uitvoering van de kredietovereenkomst.]1
----------
(1)<W 2024-12-20/49, art. 47, 139; Inwerkingtreding : 24-01-2025>
Art. VII.147/20.[2 � 1. De kredietgevers beschikken over adequaat beleid en adequate procedures, zodat zij zich inspannen om waar passend een redelijke mate van tolerantie aan te houden alvorens een handhavingsprocedure in te leiden. Bij dergelijke respijtmaatregelen wordt onder andere rekening gehouden met de individuele omstandigheden van de consument.
[3 In het raam van respijtmaatregelen kan er geen bijkomend krediet worden voorgesteld.]3
Voor wat het hypothecair krediet met roerende bestemming betreft, houdt iedere wijziging van de bestaande voorwaarden het sluiten van een nieuwe kredietovereenkomst in.
Voor wat het hypothecair krediet met onroerende bestemming betreft, gebeurt iedere wijziging als bedoeld in artikel VII.145, tweede lid, via een bijvoegsel als bedoeld in artikel VII.145, vierde lid. Iedere andere wijziging van bestaande voorwaarden houdt het sluiten van een nieuwe kredietovereenkomst in.
```

### economic-law-code-2013 p-c87f01462c9e76df16af2055 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Artikel VII.133 is overeenkomstig van toepassing.
Er worden geen dossierkosten, noch nalatigheidsinteresten noch enige andere kosten aangerekend voor de respijtmaatregelen in het kader van de toepassing van dit artikel, met uitzondering van de [3 in de oorspronkelijke kredietovereenkomst]3 bedongen debetrentevoet en eventuele bedongen kosten bij normale uitvoering van het contract, toegepast over de periode van de respijtmaatregelen.]2
[1 [2 � 2.]2 Onverminderd de toepassing van artikel VII.147/13, � 1, is elk beding dat voorziet in het verval van de termijnbepaling of in een uitdrukkelijke ontbindende voorwaarde, verboden en wordt als niet geschreven beschouwd, tenzij :
1� ingeval de consument ten minste twee termijnbedragen, een bedrag gelijk aan 20 pct. van het totale door de consument terug te betalen bedrag of de overeenkomstige bedragen voor de wedersamenstelling van het kapitaal niet heeft betaald en hij ��n maand na het versturen per aangetekende zending van een brief tot ingebrekestelling zijn verplichtingen niet is nagekomen. Die regels moeten door de kredietgever bij de consument in herinnering worden gebracht bij de ingebrekestelling;
2� ingeval van een hypothecair krediet met een roerende bestemming, indien de consument het gefinancierde roerend goed vervreemdt v��r het betalen van de prijs, of het gebruikt in strijd met de bedongen voorwaarden van de overeenkomst, terwijl de kredietgever zich de eigendom ervan had voorbehouden;
3� ingeval van een hypothecair krediet met een roerende bestemming, [3 indien de consument het kredietbedrag bedoeld in artikel VII.147/15 overschrijdt]3, en hij, een maand na het versturen per aangetekende zending van een brief houdende ingebrekestelling, zijn verplichtingen niet is nagekomen;
4� ingeval de consument failliet wordt verklaard;
5� wanneer de consument de hypothecaire zekerheid die hij bij de kredietovereenkomst had gesteld, door zijn toedoen heeft verminderd in de volgende gevallen :
a) indien het onroerend goed dat het voorwerp uitmaakt van de hypothecaire zekerheid, geheel of gedeeltelijk wordt vervreemd, verkocht, geruild, of geschonken onder de levenden;
b) indien het onroerend goed dat het voorwerp uitmaakt van een hypothecaire volmacht of hypotheekbelofte wordt bezwaard met een hypotheek.
[2 � 3.]2 De rechter kan, onverminderd de gemeenrechtelijke sancties en de toepassing van artikel VII.134, � 4, de ontbinding ten laste van de consument bevelen in de volgende gevallen :
1� indien het onroerende goed dat met een hypothecaire zekerheid bezwaard is het voorwerp uitmaakt van een beslag door een andere schuldeiser;
2� indien de hypothecaire inschrijving de met de consument overeengekomen rang niet inneemt;
3� ingeval van vermindering van de hypothecaire zekerheid door een substanti�le waardevermindering van het onroerend goed toerekenbaar aan de consument : door een wijziging van de aard of de bestemming, door een ernstige beschadiging, door een ernstige verontreiniging, door het verhuren onder de normale huurprijs of verhuren voor meer dan negen jaar tenzij het akkoord van de kredietgever werd verkregen;
4� ingeval van mede-eigendom : wijziging van de basisakte waarmee de consument heeft ingestemd, met waardevermindering als gevolg;
5� ingeval van niet aanhechting, binnen een termijn van drie maanden na het verlijden van de authentieke kredietakte en gedurende de verdere looptijd van de kredietovereenkomst, van de overeengekomen brandverzekering, schuldsaldoverzekering of tijdelijke overlijdensverzekering met constant kapitaal;
6� indien de consument bewust informatie in de zin van artikel VII.126 heeft achtergehouden of onjuist heeft weergegeven waardoor zijn kredietwaardigheid onjuist werd beoordeeld;
7� indien een aannemer, architect, metser of enige andere werkman het proces-verbaal doet opmaken bedoeld in artikel 27, 5�, van de hypotheekwet van 16 december 1851;
8� indien het door het krediet gefinancierde onroerend goed niet volledig afgewerkt is en voor verhuring geschikt binnen 24 maanden na de ondertekening van de authentieke kredietakte of de werken niet uitgevoerd worden overeenkomstig de plannen en lastenboeken of de afgeleverde vergunningen;
9� indien het krediet wordt aangewend voor een ander doel dan het door de consument opgegeven doel.
```

### wage-protection-act-1965 p-a4f71a00949df3e8773d7344 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19, lk-5e1470a1-fe23-44cd-bae0-11b281316c46, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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

### wage-protection-act-1965 p-3bcb2e46fb15c55c31980f3d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19, lk-5e1470a1-fe23-44cd-bae0-11b281316c46, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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

### wage-protection-act-1965 p-fc55ceb9bf0a226d98a5a442 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19, lk-5e1470a1-fe23-44cd-bae0-11b281316c46, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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

### wage-protection-act-1965 p-95214bec1a16b8573d9308c1 (context by lk-142913a9-0634-4aa3-a4e1-80164f887643)

```text
Art. 32. Wanneer de dienstbetrekking van de overdrager eindigt voordat de inhoudingen het bedrag van de door de vrederechter bekrachtigde overdracht hebben bereikt, zendt de gecedeerde schuldenaar de in artikel 31, tweede lid, bedoelde kennisgeving door aan de overnemer, met vermelding van het totaal der ingehouden bedragen.
De bekrachtiging behoudt haar gevolgen en de overdracht kan door iedere nieuwe werkgever worden uitgevoerd ten belope van het oorspronkelijke bedrag, verminderd met de reeds ingehouden bedragen, mits de overnemer bij een ter post aangetekende brief de bekrachtigingsbeslissing van de vrederechter en de opgave van de reeds ingehouden bedragen ter kennis van de nieuwe werkgever brengt.
```

### wage-protection-act-1965 p-39d0d6820583596981ad297f (context by lk-142913a9-0634-4aa3-a4e1-80164f887643, lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35. De bepalingen in hoofdstukken V en VI zijn van toepassing op de prestaties, bedoeld in artikel 2, laatste lid, 1°.
De bepalingen van artikel 8 van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn toepasselijk op de in artikel 2, laatste lid, 2° en 3°, vermelde prestaties.
HOOFDSTUK VI/1. [1 - Hoofdelijke aansprakelijkheid voor de betaling van het loon]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 66, 022; Inwerkingtreding : 16-04-2012>
Afdeling 1. - [1 Algemene regeling]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 20, 023; Inwerkingtreding : 04-03-2013>
```

### wellbeing-at-work-code-2017 p-8c59a69275ce0872c76d984c (cited by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8)

```text
Art. I.4-9.De werkgever brengt de werknemers die aan het gezondheidstoezicht onderworpen worden vooraf op de hoogte van het doel en de aard van de preventieve medische onderzoeken, inentingen en tuberculinetests die zij moeten ondergaan, alsook van de procedure die zij moeten volgen om deze te ondergaan.
[1 De werkgever herinnert alle werknemers, al dan niet onderworpen aan het gezondheidstoezicht, jaarlijks aan de mogelijkheid om een spontane raadpleging te vragen overeenkomstig artikel I.4-37.]1
----------
(1)<KB 2019-05-14/07, art. 5, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-a201ff99408246dee5b063e1 (cited by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8)

```text
Art. I.4-10.[2 De werkgever verzoekt de preventieadviseur-arbeidsarts om een voorafgaande gezondheidsbeoordeling, een onderzoek bij werkhervatting, een voortgezet gezondheidstoezicht, een uitbreiding van het gezondheidstoezicht, of een onderzoek in het kader van de moederschapsbescherming uit te voeren bij de kandidaat of werknemer, en vermeldt de functie of activiteit waarvoor deze gezondheidsbeoordeling vereist is.]2
De werkgever legt, in overleg met het departement of de afdeling belast met het medisch toezicht, de datum vast waarop de werknemer het preventief medisch onderzoek zal moeten ondergaan. Hij deelt deze datum mee aan de werknemer evenals om welk soort onderzoek het gaat.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 16, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-75f6dabfc8467678c2641bb4 (context by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8)

```text
Art. I.4-11.� 1. De werknemer die in het kader van een periodieke gezondheidsbeoordeling, een onderzoek bij werkhervatting, een voortgezet gezondheidstoezicht, een uitbreiding van het gezondheidstoezicht of een onderzoek in het kader van de moederschapsbescherming wordt opgeroepen om te verschijnen voor de afdeling of het departement belast met het medisch toezicht, wordt tijdens de werkuren onderworpen aan de medische onderzoeken, de inentingen en de tuberculinetests, evenals aan de geneeskundige verstrekkingen bedoeld in artikel I.4-14, � 1, tweede lid. De hieraan bestede tijd wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever.
Elke oproeping bedoeld in het eerste lid om te verschijnen voor de afdeling of het departement belast met het medisch toezicht, hetzij buiten zijn werkuren, hetzij tijdens de schorsing van de uitvoering van de arbeidsovereenkomst, hetzij in de loop van de periode van vrijstelling van arbeid, is absoluut nietig en heeft de absolute nietigheid van de beslissing van de [1 preventieadviseur-arbeidsarts]1 tot gevolg.
� 2. De Minister kan voor bepaalde categorie�n van werkgevers afwijken van de verbodsbepaling betreffende de werkuren vermeld in � 1, tweede lid op grond van de aard van het uitgevoerde werk of indien objectieve en technische redenen de toepassing van voormelde bepaling onmogelijk maken, na hiertoe voorafgaand het advies van het bevoegde paritair comit� te hebben ingewonnen.
� 3. De preventieve handelingen die door de [1 preventieadviseur-arbeidsartsen]1 krachtens de bepalingen van deze titel worden verricht, en de geneeskundige verstrekkingen, bedoeld in artikel I.4-14, � 1, tweede lid, mogen voor de werknemers geen enkele uitgave meebrengen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-4a90c90f8f573fecc04505a9 (context by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8)

```text
Art. I.4-8. De in artikel I.4-5, � 1 bedoelde lijsten kunnen te allen tijde ter plaatse bij de interne dienst geraadpleegd worden door het Comit�. De met het toezicht belaste ambtenaren kunnen eisen dat hun de nodige afschriften of uittreksels voor de uitvoering van hun opdracht worden overhandigd.
De werkgever bewaart deze lijsten gedurende ten minste vijf jaar vanaf de datum waarop deze lijsten werden opgesteld en zij mogen zowel op papier als op elektronische gegevensdrager worden bewaard.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8, lk-32193c22-fd30-45be-a27c-93517e34b6f8, lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538, lk-78f74d7f-d632-41a6-85af-c15f413ff009, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-d25ed986-3f29-4f31-ada0-393503b38526, lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8, lk-32193c22-fd30-45be-a27c-93517e34b6f8, lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538, lk-78f74d7f-d632-41a6-85af-c15f413ff009, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-d25ed986-3f29-4f31-ada0-393503b38526, lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-1546a5c3-a206-439a-8fb8-4fda384a9db8, lk-32193c22-fd30-45be-a27c-93517e34b6f8, lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538, lk-78f74d7f-d632-41a6-85af-c15f413ff009, lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0, lk-d25ed986-3f29-4f31-ada0-393503b38526, lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wage-protection-act-1965 p-fb9c11f47c62cace6f69b970 (context by lk-177c0fcd-941d-4474-a2e8-e6d8f940dd64)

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

### wage-protection-act-1965 p-f60d41fe83b190fc6ddd74eb (cited by lk-177c0fcd-941d-4474-a2e8-e6d8f940dd64)

```text
Art. 36. De werkgevers, met uitzondering van de door artikel 1, tweede lid, 2°, bedoelde personen, moeten zich schikken naar de bepalingen van de besluiten genomen ter uitvoering van (het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten). <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
De Koning kan het geheel of een deel van de bepalingen van (het voormelde koninklijk besluit nr 5 van 23 oktober 1978) en van de uitvoeringsbesluiten ervan toepasselijk maken op de door artikel 1, tweede lid, 2°, bedoelde personen. <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
```

### wage-protection-act-1965 p-44e738e4a9114107d5c945fd (context by lk-177c0fcd-941d-4474-a2e8-e6d8f940dd64)

```text
Art. 37.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 47, 021; Inwerkingtreding : 01-07-2011>
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (context by lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-15cabdc4401969fe1d11c126 (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 16. Zelfs op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere, al dan niet beloonde lastgeving, is het verboden:
1° aan de werkgever, aan zijn echtgenoot, aan zijn kinderen of de personen die bij hem inwonen, of aan zijn aangestelden het loon van de werknemer te overhandigen aan:
a) de exploitant, de houder, de zaakvoerder of de vergunninghouder van een kantine, van een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht, of van een vermaakgelegenheid;
b) de echtgenoot, de kinderen of de personen die bij hem inwonen, of de aangestelden van de onder a) bedoelde personen;
c) ieder die bij een van de onder a) genoemde personen inwoont;
2° aan de onder 1°, a), b) en c), bedoelde personen het loon van de werknemer in ontvangst te nemen.
```

### wage-protection-act-1965 p-eb6bb5351a200a37b10ff0f2 (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 17. Het is aan een ieder verboden, zelfs indien hij handelt op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere lastgeving:
1° er een gewoonte van te maken aan de werknemer zelfs om niet een geldvoorschot te geven en vervolgens van de werkgever of van zijnentwege het loon van die werknemer in ontvangst te nemen;
2° er een gewoonte van te maken tegen vergoeding het loon van de werknemer in ontvangst te nemen.
```

### wage-protection-act-1965 p-2ec43794bc4c2929648b4bcb (context by lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 18. (.....) Het is de werkgever verboden aan de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, bij zijn indiensttreding, tijdens zijn dienstbetrekking of bij het beëindigen ervan, onder enige benaming van kosten of anderzins, en voor welk doel ook, stortingen op de te zijnen behoeve overhandigde fooien of bedieningsgeld op te leggen of hierop andere dan wettelijke toegelaten inhoudingen te doen, of de dienstbetrekking of de voortzetting ervan afhankelijk te stellen van enigerlei storting. <KB 1-3-1971, art. 16, 4° en 5°.>
§ 2. (.....) <KB 1-3-1971, art. 16, 5°.>
HOOFDSTUK III. _ Meting van de arbeid.
```

### wellbeing-at-work-code-2017 p-b97827b282790da8b81e5c70 (context by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-20. De werkgever neemt de nodige maatregelen opdat alleen werknemers die passende instructies hebben gekregen, toegang hebben tot de zones met ernstige en specifieke gevaren.
```

### wellbeing-at-work-code-2017 p-1f85bf077645efb1a5210a7c (cited by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-21. De werkgever zorgt ervoor dat iedere werknemer een voldoende en aangepaste vorming in verband met het welzijn van de werknemers bij de uitvoering van hun werk ontvangt die speciaal gericht is op zijn werkpost of functie.
Deze vorming wordt inzonderheid gegeven :
1� bij indienstneming;
2� bij een overplaatsing of verandering van functie;
3� bij de invoering van een nieuw arbeidsmiddel of verandering van een arbeidsmiddel;
4� bij de invoering van een nieuwe technologie.
Deze vorming wordt aangepast aan de ontwikkeling van de risico's en aan het ontstaan van nieuwe risico's en wordt indien nodig, op gezette tijden herhaald.
De kosten van de vorming mogen niet ten laste zijn van de werknemers. De vorming wordt gegeven tijdens de werktijd.
HOOFDSTUK IV. - Verplichtingen van de werkgever in verband met bepaalde documenten
```

### wellbeing-at-work-code-2017 p-de486a62cdf95d388347d609 (context by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-22.[1 De werkgever houdt het jaarverslag van de interne dienst, bedoeld in artikel II. 1-6, � 1, 2�, b), ter beschikking van de met het toezicht belaste ambtenaren.]1
----------
(1)<KB 2018-02-07/05, art. 1, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK V. - Maatregelen bij noodsituaties en in geval van ernstig en onmiddellijk gevaar
```

### wellbeing-at-work-code-2017 p-e090d76653949122e4e0272e (context by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-17. � 1. De werkgever informeert de werknemers over de opdrachten en taken van de interne en de externe dienst en van de verschillende preventieadviseurs.
� 2. De werkgever vermeldt op een voor de werknemers gemakkelijk toegankelijke plaats de namen en de contactgegevens van de preventieadviseurs bevoegd voor arbeidsveiligheid, arbeidsgeneeskunde en psychosociale aspecten, en desgevallend de naam en de contactgegevens van de vertrouwenspersoon en van de externe dienst.
```

### wellbeing-at-work-code-2017 p-78371a851de590b83746f40c (cited by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-18. De werkgever stelt, voor de hi�rarchische lijn en voor de werknemers, een programma op tot vorming inzake het welzijn van de werknemers bij de uitvoering van hun werk, rekening houdend met de gegevens van het globaal preventieplan.
Dit programma evenals de inhoud van de vorming zelf houden rekening met de instructies die krachtens de reglementering moeten worden opgesteld.
```

### wellbeing-at-work-code-2017 p-9c1ca3ae335d66a9dd86f76b (context by lk-32193c22-fd30-45be-a27c-93517e34b6f8)

```text
Art. I.2-19. Wanneer de werkgever een werknemer met de uitvoering van een taak belast neemt hij de bekwaamheid van de betrokken werknemer op het gebied van het welzijn op het werk in aanmerking.
```

### wage-protection-act-1965 p-e27a51a10b6a5abb5dfa093c (cited by lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905, lk-5e1470a1-fe23-44cd-bae0-11b281316c46)

```text
Art. 3bis. <Ingevoegd bij W 2002-06-26/55, art. 81; Inwerkingtreding : 01-07-2005> De werknemer heeft recht op de betaling, door de werkgever, van het hem verschuldigde loon. Dit recht op de betaling van het loon heeft betrekking op het loon, vooraleer de in artikel 23 bedoelde inhoudingen in mindering zijn gebracht.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (cited by lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905, lk-5e1470a1-fe23-44cd-bae0-11b281316c46)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (context by lk-3d34a000-80eb-40fb-ad81-cf6c2bc70905)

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

### wage-protection-act-1965 p-74540d749d13c9d6b77479ad (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Tekst
HOOFDSTUK I. _ Werkingssfeer
```

### wage-protection-act-1965 p-cd63b65f0760819b5cfcb918 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Artikel 1. Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld
1° met werknemers: de leerlingen, alsook de personen, die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers: de personen die de onder 1° bedoelde personen tewerkstellen.
Ieder die geheel of gedeeltelijk beloond wordt met fooien of bedieningsgeld wordt, behoudens tegenbewijs, geacht werknemer te zijn in de zin van dit artikel.
Deze wet doet geen afbreuk aan gunstiger bijzondere regelingen die voor bepaalde categorieën van werknemers zijn of zullen worden getroffen door of krachtens een andere wet.
```

### wage-protection-act-1965 p-8028c64d5405b5cfab566411 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 1bis.<Ingevoegd bij W 1999-04-07/32, art. 23; Inwerkingtreding : 01-01-2000> Deze wet is niet van toepassing op de werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst [1 , noch op de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2.
----------
(1)<W 2018-07-18/03, art. 31, 030; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 47, 032; Inwerkingtreding : 01-01-2021>
```

### wage-protection-act-1965 p-76b530951cd02bd6b9601b7e (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 2.Deze wet verstaat onder "loon" :
1° het loon in geld waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever;
2° de fooien of het bedieningsgeld waarop de werknemer recht heeft ingevolge zijn dienstbetrekking of krachtens het gebruik;
3° de in geld waardeerbare voordelen waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever.
De Koning kan, op voorstel van de Nationale Arbeidsraad, het begrip "loon", zoals omschreven in het eerste lid, uitbreiden.
(Voor de toepassing van deze wet, moeten evenwel niet als loon worden beschouwd :
1° de vergoedingen rechtstreeks of onrechtstreeks door de werkgever betaald :
a) als vakantiegeld;
b) die moeten worden beschouwd als een aanvulling van de vergoedingen verschuldigd tengevolge van een arbeidsongeval of een beroepsziekte;
c) die moeten worden beschouwd als een aanvulling van de voordelen toegekend voor de verschillende takken van de sociale zekerheid;
2° de uitkeringen in speciën of in aandelen, of deelbewijzen aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1.) <W 2001-05-22/33, art. 32, 010; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001>
(In afwijking van het vorige lid, 1°, c), kan de Koning, na advies van de Nationale Arbeidsraad, overeenkomstig de modaliteiten en voorwaarden bepaald bij een in Ministerraad overlegd besluit, evenwel als loon beschouwen, de vergoedingen, rechtstreeks of onrechtstreeks door de werkgever betaald als een aanvulling bij alle of sommige uitkeringen van sociale zekerheid.
Voor toepassing van het vorig lid kan de Koning inzonderheid een onderscheid maken naargelang :
- de aanvullende vergoedingen worden toegekend op basis van een collectieve arbeidsovereenkomst afgesloten in de Nationale Arbeidsraad, van een collectieve arbeidsovereenkomst afgesloten in een paritair comité of paritair subcomité geldend voor alle ondernemingen die ressorteren onder het toepassingsgebied van het paritair comité of paritair subcomité, van een collectieve arbeidsovereenkomst afgesloten in een paritair comité of paritair subcomité niet geldend voor alle ondernemingen die ressorteren onder het toepassingsgebied van het paritair comité of paritair subcomité, van een collectieve arbeidsovereenkomst afgesloten in de onderneming, op basis van een individueel akkoord tussen werkgever en werknemer of op basis van een éénzijdige toezegging vanwege de werkgever;
- de leeftijd van de werknemer op het ogenblik van de eerste toekenning van de aanvullende vergoeding (en de periode gedurende dewelke de aanvullende vergoeding wordt toegekend, waarbij inzonderheid rekening wordt gehouden met het al dan niet doorbetalen tot aan het opnemen van het pensioen of het brugpensioen); <W 2005-12-23/30, art. 50, 017; Inwerkingtreding : 01-04-2006>
- de hoogte van het bedrag van de aanvullende vergoeding, waarbij wordt rekening gehouden met het maximaal voordeel dat de werknemer zou kunnen ontvangen, zonder dat het vereist is dat de voorwaarden om dit maximaal voordeel te kunnen ontvangen, werkelijk worden vervuld;
- de datum van regeling bedoeld onder a) waarop de toekenning van de aanvullende vergoeding gebaseerd is;
- de datum van eerste toekenning aan de werknemer van de aanvullende vergoeding;
- de regeling bedoeld onder a) waarop de toekenning van de aanvullende vergoeding gebaseerd is al dan niet uitdrukkelijk bepaalt dat de aanvullende vergoeding verder uitbetaald wordt in geval van werkhervatting van de werknemer bij een andere werkgever dan deze in wiens opdracht de aanvullende vergoeding rechtstreeks of onrechtstreeks wordt uitbetaald;
- de werknemer in de beschouwde maand het werk heeft hervat bij een andere werkgever dan deze in wiens opdracht de aanvullende vergoeding rechtstreeks of onrechtstreeks wordt uitbetaald.) <W 2004-12-27/30, art. 146, 015; Inwerkingtreding : 01-04-2006; wijzigende bepaling opgeheven bij W 2006-12-27/32, art. 146>
```

### wage-protection-act-1965 p-108b51f52b5063f881e7e644 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-5e1470a1-fe23-44cd-bae0-11b281316c46)

```text
----------
(1)<W 2018-12-14/02, art. 10, 031; Inwerkingtreding : 01-01-2018>
HOOFDSTUK II. - Bescherming van het loon
```

### wage-protection-act-1965 p-27c2e51343f7ce75089fcc09 (cited by lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 12. De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in.
Zij geldt slechts als ontvangstbewijs.
```

### wage-protection-act-1965 p-cb9b98830cf8341554c19cd8 (cited by lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 13. Het loon moet derwijze worden uitbetaald dat de werknemer zich niet tijdens een gewone rustdag moet verplaatsen.
```

### wage-protection-act-1965 p-d56a96736010119e27eedce0 (cited by lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19)

```text
Art. 14. De uitbetaling van hand tot hand moet, behoudens akkoord van partijen, gedaan worden op de plaats waar de arbeid wordt verricht of in de onmiddellijke nabijheid ervan.
Behalve voor de daarin te werk gestelde werknemers, mag de uitbetaling in geen geval geschieden:
1° in een kantine, in een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht;
2° in vermaakgelegenheden;
3° in lokalen palend aan de onder 1° en 2° genoemde plaatsen of in de aanhorigheden daarvan.
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (context by lk-48cf27ab-d7ce-4899-ae4d-9c5778e34d19)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wellbeing-at-work-code-2017 p-290dd9dc39ebb8138a69925a (context by lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538)

```text
Art. I.3-9.De interne procedure maakt het mogelijk dat de werknemer bij de vertrouwenspersoon of de preventieadviseur psychosociale aspecten, volgens de nadere regels bepaald bij dit hoofdstuk, een verzoek indient tot :
a) hetzij een informele psychosociale interventie;
b) hetzij een formele psychosociale interventie.
De preventieadviseur psychosociale aspecten en de vertrouwenspersoon kunnen betrokken worden bij de concrete uitwerking van deze procedure.
Deze nadere regels dienen binnen de onderneming of de instelling het voorwerp uit te maken van een akkoord van het Comit� overeenkomstig artikel 32/2, � 2, vierde lid van de wet. Indien geen akkoord wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar.
De ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Indien geen verzoening wordt bereikt, verstrekt deze ambtenaar een advies waarvan [1 bij aangetekende zending]1 kennis wordt gegeven aan de werkgever. De werkgever stelt het Comit� in kennis van het advies van deze ambtenaar binnen een termijn van dertig dagen vanaf de kennisgeving en neemt een beslissing overeenkomstig artikel 32/2, � 2, vierde lid van de wet.
----------
(1)<KB 2024-05-12/20, art. 9, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-46964683efc83e029d17e7af (cited by lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538)

```text
Art. I.3-10. � 1. De werknemers moeten de mogelijkheid hebben om de vertrouwenspersoon of de preventieadviseur psychosociale aspecten te kunnen raadplegen tijdens de werkuren.
Indien de gewone arbeidstijdregeling die van toepassing is bij de werkgever het onmogelijk maakt dat de werknemer de vertrouwenspersoon of de preventieadviseur psychosociale aspecten kan raadplegen tijdens de werkuren, mag deze raadpleging ook buiten deze werkuren gebeuren, indien dit wordt voorzien door een collectieve arbeidsovereenkomst of, bij ontstentenis, het arbeidsreglement.
In beide gevallen wordt de tijd besteed aan de raadpleging van de vertrouwenspersoon of de preventieadviseur psychosociale aspecten beschouwd als arbeidstijd.
� 2. De verplaatsingskosten die werden gemaakt om zich te begeven naar de vertrouwenspersoon of de preventieadviseur psychosociale aspecten zijn ten laste van de werkgever, ongeacht het moment waarop de raadpleging plaatsvond.
Afdeling 2. - Fase voorafgaand aan een verzoek tot psychosociale interventie
```

### wellbeing-at-work-code-2017 p-46c6a6a9a148e5a38eaf032f (context by lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538)

```text
Art. I.3-11. Uiterlijk tien kalenderdagen na het eerste contact hoort de vertrouwenspersoon of de preventieadviseur psychosociale aspecten de werknemer en informeert hij hem over de mogelijkheden tot interventie bedoeld in artikel I.3-9.
Indien deze raadpleging plaatsvindt tijdens een persoonlijk onderhoud overhandigt de tussenkomende partij aan de werknemer, op diens vraag, een document ter bevestiging van dit persoonlijk onderhoud.
De werknemer kiest, in voorkomend geval, het type interventie waarvan hij gebruik wenst te maken.
Afdeling 3. - Verzoek tot informele psychosociale interventie
```

### wage-protection-act-1965 p-d04329a96b6bf2b2952a2a03 (cited by lk-5e1470a1-fe23-44cd-bae0-11b281316c46)

```text
Art. 3. Het is de werkgever verboden de vrijheid van de werknemer om naar goeddunken over zijn loon te beschikken, op enigerlei wijze te beperken.
```

### welfare-act-1996 p-a6ad5b1a05a36a780ab74d84 (context by lk-73e1b533-c34c-4485-aa7c-d700c24a3066)

```text
Art. 32nonies.[2 De werknemer die meent het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk kan, onder de voorwaarden en volgens de nadere regels vastgesteld met toepassing van artikel 32/2, § 5, zich richten tot de preventieadviseur of de vertrouwenspersoon bedoeld in artikel 32sexies om hen een informele psychosociale interventie te vragen of zich richten tot de preventieadviseur bedoeld in artikel 32sexies, § 1, om hem een formele psychosociale interventie te vragen voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk.]2
De in het eerste lid bedoelde werknemer kan zich eveneens richten tot de met het toezicht belaste ambtenaar bedoeld in artikel 80, die, overeenkomstig [1 het Sociaal Strafwetboek]1, onderzoekt of de werkgever de bepalingen van dit hoofdstuk alsook zijn uitvoeringsbesluiten naleeft.
----------
(1)<W 2010-06-06/06, art. 83, 021; Inwerkingtreding : 01-07-2011>
(2)<W 2014-02-28/21, art. 20, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-7dbe508e45f3314c9c6a2f61 (cited by lk-73e1b533-c34c-4485-aa7c-d700c24a3066)

```text
Art. 32decies.<W 2007-02-06/44, art. 2, 016; Inwerkingtreding : 16-06-2007> § 1. [1 Onverminderd de toepassing van de artikelen 1724 tot 1737 van het Gerechtelijk Wetboek die betrekking hebben op de bemiddeling, kan al wie een belang kan aantonen voor het bevoegde rechtscollege een vordering instellen om de naleving van de bepalingen van deze afdeling af te dwingen.]1
Indien de arbeidsrechtbank vaststelt dat de werkgever een procedure voor de behandeling van [1 een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk]1 heeft opgesteld in uitvoering van deze wet en zijn uitvoeringsbesluiten en zij vaststelt dat deze procedure wettig kan worden toegepast, kan de rechtbank, wanneer de werknemer zich rechtstreeks tot haar richt, aan deze werknemer bevelen de voornoemde procedure toe te passen. In dat geval wordt de behandeling van de zaak opgeschort tot deze procedure is beëindigd.
[1 § 1/1. Al wie een belang kan aantonen kan voor [2 het bevoegde rechtscollege]2 een vordering tot schadevergoeding instellen.
Tot herstel van de materiële en morele schade wegens geweld, pesterijen of ongewenst seksueel gedrag op het werk is de dader van de feiten een schadevergoeding verschuldigd die, naar keuze van het slachtoffer, gelijk is aan :
1° hetzij de werkelijk door het slachtoffer geleden schade. In dit geval moet het slachtoffer de omvang van de geleden schade bewijzen;
2° hetzij een forfaitair bedrag dat overeenstemt met het brutoloon voor drie maanden. In de volgende gevallen wordt het bedrag verhoogd tot het brutoloon voor zes maanden :
a) wanneer de gedragingen verband houden met een discriminatiegrond bedoeld in de wetten ter bestrijding van discriminatie;
b) wanneer de dader zich in een gezagsrelatie bevindt ten aanzien van het slachtoffer;
c) omwille van de ernst van de feiten.
Het forfaitair bedrag bedoeld in het tweede lid, 2°, kan niet worden toegekend aan andere dan de in artikel 2, § 1, bedoelde personen die in contact komen met de werknemers bij de uitvoering van hun werk, wanneer zij handelen buiten het kader van hun beroepsactiviteit.
Het bruto maandloon van de zelfstandige wordt berekend door het bruto belastbaar beroepsinkomen dat is vermeld op het meest recente aanslagbiljet van de personenbelasting te delen door twaalf.
Het bruto maandloon dat als basis dient voor de berekening van het forfaitair bedrag bedoeld in het tweede lid, 2°, mag het bedrag van het loon vermeld in artikel 39 van de arbeidsongevallenwet van 10 april 1971, dat gedeeld wordt door twaalf, niet overschrijden.]1
§ 2. Op verzoek van de persoon die verklaart het voorwerp te zijn van feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk of van de organisaties en instellingen bedoeld in artikel 32duodecies stelt de voorzitter van de arbeidsrechtbank het bestaan vast van deze feiten en [1 beveelt hij aan de dader de staking]1 ervan, binnen de door hem vastgestelde termijn, zelfs indien deze feiten onder het strafrecht vallen.
[1 De vordering bedoeld in het eerste lid wordt ingeleid bij verzoekschrift op tegenspraak en behandeld zoals in kort geding.]1
Over de vordering wordt uitspraak gedaan niettegenstaande vervolging wegens dezelfde feiten voor enig strafgerecht.
[1 ...]1
Binnen vijf dagen na de uitspraak van de beschikking zendt de griffier bij gewone brief een niet ondertekend afschrift van de beschikking aan elke partij en aan de arbeidsauditeur.
De voorzitter van de arbeidsrechtbank kan de opheffing van de staking bevelen zodra bewezen is dat een einde is gemaakt aan de feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk.
De voorzitter van de arbeidsrechtbank kan bevelen dat zijn beslissing of de samenvatting die hij opstelt wordt aangeplakt tijdens de door hem bepaalde termijn, in voorkomend geval zowel buiten als binnen de inrichtingen van de werkgever en dat zijn vonnis of de samenvatting die hij opstelt in kranten of op enige andere wijze wordt bekendgemaakt. Dit alles gebeurt op kosten van de dader. Deze maatregelen van openbaarmaking mogen evenwel slechts opgelegd worden indien zij er kunnen toe bijdragen dat de gewraakte daad of de uitwerking ervan ophouden.
§ 3. Aan de werkgever kunnen [1 ...]1 maatregelen worden opgelegd die tot doel hebben de bepalingen [1 van deze afdeling]1 en zijn uitvoeringsbesluiten te doen naleven.
```

### welfare-act-1996 p-0bd94333ce3284fcebfb48f2 (cited by lk-73e1b533-c34c-4485-aa7c-d700c24a3066)

```text
De in het eerste lid bedoelde [1 ...]1 maatregelen hebben inzonderheid betrekking op :
1° de toepassing van de preventiemaatregelen;
2° maatregelen die er voor zorgen dat er daadwerkelijk een einde wordt gesteld aan de feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk. [1 Deze maatregelen kunnen voorlopig zijn.]1
[1 De vordering betreffende deze maatregelen is onderworpen aan dezelfde procedureregels als deze bedoeld in § 2, tweede tot vierde lid.]1
----------
(1)<W 2014-03-28/21, art. 2, 030; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 13, 045; Inwerkingtreding : 01-06-2023>
```

### welfare-act-1996 p-ebc888c38b4239b980e04540 (context by lk-73e1b533-c34c-4485-aa7c-d700c24a3066)

```text
Art. 32undecies. <ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Wanneer een persoon die een belang kan aantonen voor het bevoegde rechtscollege feiten aanvoert die het bestaan van geweld, pesterijen of ongewenst seksueel gedrag op het werk kunnen doen vermoeden, valt de bewijslast dat er zich geen geweld, pesterijen of ongewenst seksueel gedrag op het werk hebben voorgedaan ten laste van de verweerder.
Het eerste lid is niet van toepassing of de strafrechtspleging en doet geen afbreuk aan andere gunstigere wetsbepalingen inzake bewijslast.
```

### wellbeing-at-work-code-2017 p-9431969197b7494dcf29eb47 (cited by lk-78f74d7f-d632-41a6-85af-c15f413ff009, lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

```text
Art. I.2-25. De werkgever zorgt ervoor dat elke werknemer, wanneer een ernstig en onmiddellijk gevaar voor zijn eigen veiligheid of die van anderen dreigt en het onmogelijk is contact op te nemen met het bevoegde lid van de hi�rarchische lijn of de interne dienst en rekening houdend met zijn technische kennis en middelen, de nodige passende maatregelen kan nemen om de gevolgen van een dergelijk gevaar te voorkomen.
Zijn optreden mag dan voor hem geen enkel nadeel met zich brengen, tenzij hij ondoordacht heeft gehandeld of een zware fout heeft begaan.
```

### wellbeing-at-work-code-2017 p-63ef3bb4b25786522038ba19 (cited by lk-78f74d7f-d632-41a6-85af-c15f413ff009, lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

```text
Art. I.2-26. Een werknemer die, in geval van een niet te vermijden, ernstig en onmiddellijk gevaar, zijn werkpost of een gevaarlijke zone verlaat, mag daar geen nadeel van ondervinden en moet worden beschermd tegen alle ongerechtvaardigde nadelige gevolgen daarvan.
Hij stelt onmiddellijk het bevoegde lid van de hi�rarchische lijn en de interne dienst hiervan in kennis.
HOOFDSTUK VI. [1 - Bijzondere preventiemaatregelen in geval van een epidemie of een pandemie]1
----------
(1)<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>
```

### wellbeing-at-work-code-2017 p-a2ffa2118c7b2dfe71e0d9e0 (context by lk-78f74d7f-d632-41a6-85af-c15f413ff009)

```text
Art. I.2-27.[1 � 1. In geval van een epidemie of pandemie neemt de werkgever tijdig de bijzondere en passende preventiemaatregelen zoals bedoeld in dit artikel, ten aanzien van de werknemers en de andere personen die zich op de arbeidsplaats bevinden. Dit is het geval zolang de epidemische noodsituatie door de Koning is afgekondigd krachtens artikel 3 van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie.
Tijdens een periode van 2 maanden die volgt op het einde van de epidemische noodsituatie bedoeld in het eerste lid, neemt de werkgever minstens de bijzondere en passende preventiemaatregelen die gelden tijdens fase 1 zoals bepaald in � 3.
� 2. De bijzondere preventiemaatregelen zijn veiligheids- en gezondheidsmaatregelen van materi�le, technische en/of organisatorische aard om het bewaren van voldoende afstand tussen personen maximaal te garanderen, het verspreiden van het infectieus agens op het werk te voorkomen, en de gevolgen van de epidemie of pandemie op de arbeidsplaats te beheersen en te beperken, met als doel ervoor te zorgen dat werknemers in een veilige en gezonde werkomgeving kunnen blijven werken in de context van een epidemie of pandemie. Het gaat om:
1� algemene maatregelen inzake informatie, instructies, sensibilisering, telewerk, ventilatie en verluchting, het bewaren van voldoende afstand tussen personen, het dragen van een mondmasker en hygi�ne;
2� maatregelen bij verplaatsingen van en naar de onderneming en bij dienstverplaatsingen;
3� maatregelen binnen de onderneming, inzonderheid op de werkplek, bij circulatie binnen de onderneming, tijdens rust- en lunchpauzes, in kleedkamers, douches en toiletten, tijdens vergaderingen en opleidingen, en tijdens bedrijfsfeesten, drinks, teambuildings en evenementen;
4� maatregelen bij contact met derden, inzonderheid met externen, bij werken met werknemers van buitenaf of met meerdere werkgevers op eenzelfde arbeidsplaats, of bij werken op verplaatsing, bij offsite werkzaamheden op werven, openbaar domein, parken en wegen;
5� maatregelen bij ziekte(symptomen), quarantaine en isolatie.
� 3. De bijzondere preventiemaatregelen vari�ren in functie van de ernst van de epidemie of van de pandemie in de onderneming en in de samenleving. Daartoe worden zij ingedeeld in 3 fases:
1� fase 1 (waakzaamheidsfase): maatregelen om de verspreiding van een infectieus agens in de onderneming te beheersen. Deze fase omvat het basisniveau van bescherming in geval van een epidemie of pandemie; deze fase is automatisch en minstens van toepassing van zodra de epidemie of pandemie door de Koning wordt afgekondigd, en eindigt 2 maanden na het einde van de epidemische noodsituatie.
2� fase 2 (interventiefase): maatregelen om een (dreigende) uitbraak onder controle te krijgen en/of de verspreiding van een infectieus agens te beperken, onder meer in het kader van clusterbeheer. Deze fase wordt geactiveerd:
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of een (dreigende) uitbraak in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of (dreigende) uitbraken in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten : door de bevoegde overheid, wanneer er sprake is van een verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
3� fase 3 (kritische fase): maatregelen om een (wijdverspreide) epidemie of pandemie in te dijken en een (gehele of gedeeltelijke) lockdown of sluiting van de onderneming(en) te vermijden. Deze fase wordt geactiveerd :
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een uitbraak en/of een sterk verhoogde circulatie van het infectieus agens in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van uitbraken en/of een sterk verhoogde circulatie van het infectieus agens in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten: door de bevoegde overheid, wanneer er sprake is van een sterk verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
In geval van een verbetering van de epidemische situatie in de onderneming, de sector of in alle of bepaalde ondernemingen of voor bepaalde activiteiten, gebeurt de terugkeer naar een vorige fase volgens dezelfde procedure en door dezelfde bevoegde instantie als bij het activeren van een fase, zonder dat dit evenwel afbreuk kan doen aan de beslissing tot activering van een strengere fase genomen op een hoger beslissingsniveau.
� 4. De [2 FOD Werkgelegenheid]2 geeft in overleg met de sociale partners van de Hoge Raad invulling aan de bijzondere preventiemaatregelen in de vorm van een "Generieke Gids Veilig Werken tijdens een epidemie of een pandemie", rekening houdend met de aard en de specifieke eigenschappen van het infectieus agens en met de ernst van de epidemie of pandemie. Zij passen deze Gids indien nodig aan aan de evolutie van het infectieus agens en de actuele wetenschappelijke inzichten.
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

### wellbeing-at-work-code-2017 p-b12075effa657f2c5dd53207 (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-17. De preventieadviseur psychosociale aspecten brengt de volgende personen zo snel mogelijk schriftelijk op de hoogte :
1� de werkgever :
a) van het feit dat een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter werd ingediend;
b) van het feit dat dit verzoek wordt behandeld overeenkomstig onderafdeling 3;
c) van de risicosituatie die beschreven werd door de verzoeker zonder de identiteit van de verzoeker mee te delen;
d) van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft.
2� de verzoeker :
a) van het feit dat zijn verzoek hoofdzakelijk betrekking heeft op risico's met een collectief karakter;
b) van het feit dat dit verzoek wordt behandeld overeenkomstig de onderafdeling 3;
c) van de datum waarop de werkgever zijn beslissing moet treffen betreffende de gevolgen die hij aan het verzoek geeft.
```

### wellbeing-at-work-code-2017 p-ece96dffae6f05f9b430b78f (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-18. � 1. De werkgever neemt een beslissing betreffende de gevolgen die hij aan het verzoek geeft.
Indien de werkgever, met het oog op het nemen van deze beslissing, een risicoanalyse uitvoert, moet deze uitgevoerd worden overeenkomstig artikel I.3-4.
� 2. In de ondernemingen waar een Comit� of een vakbondsafvaardiging bestaat, neemt de werkgever een beslissing overeenkomstig de volgende procedure :
1� hij deelt het document bedoeld in artikel I.3-17, 1�, c mee aan het Comit� of aan de vakbondsafvaardiging;
2� hij vraagt hun advies over de wijze waarop het verzoek zal behandeld worden;
3� in voorkomend geval, deelt hij hen de resultaten mee van de risicoanalyse bedoeld in artikel I.3-4, die uitsluitend anonieme gegevens bevatten;
4� hij vraagt hun advies over de gevolgen die aan het verzoek worden gegeven.
```

### wellbeing-at-work-code-2017 p-b57b3a900cd2c2a0c40b96af (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-19. Binnen een termijn van maximum 3 maanden vanaf de mededeling bedoeld in artikel I.3-17, deelt de werkgever schriftelijk zijn gemotiveerde beslissing mee betreffende de gevolgen die hij aan het verzoek geeft :
1� aan de preventieadviseur psychosociale aspecten die de verzoeker ervan op de hoogte brengt;
2� aan de preventieadviseur belast met de leiding van de interne dienst, wanneer de preventieadviseur psychosociale aspecten deel uitmaakt van een externe dienst;
3� aan het Comit� of aan de vakbondsafvaardiging.
Wanneer de werkgever de risicoanalyse in toepassing van artikel I.3-4 uitvoert, mag deze termijn verlengd worden met maximum 3 maanden.
De werkgever voert zo snel mogelijk de maatregelen uit die hij beslist heeft te nemen.
```

### wellbeing-at-work-code-2017 p-6c6bd9534bb1a7399d8c0c5d (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-12. De informele psychosociale interventie bestaat in het op een informele wijze zoeken naar een oplossing door de verzoeker en de vertrouwenspersoon of de preventieadviseur psychosociale aspecten, door middel van inzonderheid :
1� gesprekken die het onthaal, het actief luisteren of een advies omvatten;
2� een interventie bij een andere persoon van de onderneming, inzonderheid bij een lid van de hi�rarchische lijn;
3� een verzoening tussen de betrokken personen voor zover zij hiermee akkoord gaan.
Het type informele psychosociale interventie gekozen door de verzoeker wordt opgenomen in een document dat wordt gedateerd en ondertekend door de tussenkomende partij en door de verzoeker die daarvan een kopie ontvangt.
Afdeling 4. - Verzoek tot formele psychosociale interventie
Onderafdeling 1. - Definitie
```

### wellbeing-at-work-code-2017 p-d88de9cb7024fc39b5582b97 (cited by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-13. � 1. Het verzoek tot formele psychosociale interventie houdt in dat de werknemer aan de werkgever vraagt om de gepaste collectieve en individuele maatregelen te nemen op basis van een analyse van de specifieke arbeidssituatie en op basis van de voorstellen van maatregelen, die werden gedaan door de preventieadviseur psychosociale aspecten en die opgenomen zijn in een advies waarvan de inhoud wordt bepaald in artikel I.3-24.
� 2. Wanneer het verzoek tot formele psychosociale interventie, volgens de werknemer, betrekking heeft op feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, draagt dit verzoek de naam van "verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk".
Dit verzoek wordt behandeld overeenkomstig deze afdeling 4, met uitzondering van de onderafdeling 3 en onder voorbehoud van de toepassing van de bijzondere regels bedoeld in afdeling 5 van dit hoofdstuk.
Onderafdeling 2. - Indiening van het verzoek
```

### wellbeing-at-work-code-2017 p-2e7d44936de778a00d4429ea (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-14. � 1. Indien de werknemer geen gebruik wenst te maken van de informele psychosociale interventie of indien deze niet tot een oplossing heeft geleid, kan de werknemer tegenover de preventieadviseur psychosociale aspecten zijn wil uitdrukken om een verzoek tot formele psychosociale interventie in te dienen.
� 2. De werknemer heeft een verplicht persoonlijk onderhoud met de preventieadviseur psychosociale aspecten alvorens zijn verzoek in te dienen.
Dit onderhoud vindt plaats binnen een termijn van tien kalenderdagen volgend op de dag waarop de werknemer zijn wil heeft uitgedrukt om zijn verzoek in te dienen. De werknemer en de preventieadviseur psychosociale aspecten zorgen er voor dat deze termijn wordt gerespecteerd.
De preventieadviseur psychosociale aspecten bevestigt in een document dat het verplicht persoonlijk onderhoud heeft plaats gevonden en overhandigt hiervan een kopie aan de werknemer.
```

### wellbeing-at-work-code-2017 p-a33e5c879520f16e42840ea6 (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-16. Wanneer de situatie die de verzoeker beschrijft hoofdzakelijk betrekking heeft op risico's die een collectief karakter vertonen, wordt het verzoek behandeld overeenkomstig de onderafdeling 3.
Wanneer de situatie die de verzoeker beschrijft hoofdzakelijk betrekking heeft op risico's die een individueel karakter vertonen, wordt het verzoek behandeld overeenkomstig de onderafdeling 4.
Onderafdeling 3. Verzoek met een hoofdzakelijk collectief karakter
```

### wellbeing-at-work-code-2017 p-67161068c8cbe7479fdfc216 (context by lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0)

```text
Art. I.3-20. Indien nodig, deelt de preventieadviseur psychosociale aspecten, onmiddellijk en in elk geval voor het verstrijken van de termijn van drie maanden bedoeld in artikel I.3-19, schriftelijk aan de werkgever voorstellen voor preventiemaatregelen mee, die een bewarend karakter kunnen hebben, om te voorkomen dat de gezondheid van de verzoeker ernstig wordt aangetast.
De werkgever voert zo snel mogelijk de maatregelen uit die werden voorgesteld door de preventieadviseur psychosociale aspecten of die een gelijkwaardig beschermingsniveau bieden.
```

### wage-protection-act-1965 p-22343d68d3e75b7ac8e3811e (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/1.[1 § 1. Voor de toepassing van [2 deze afdeling]2 wordt verstaan onder :
1° activiteiten : de werken of diensten bepaald door de Koning na eenparig advies van de bevoegde paritaire comités of subcomités. Bij ontstentenis van bevoegd of werkend paritair comité of subcomité wordt dit eenparig advies gegeven door de Nationale Arbeidsraad. Het geraadpleegde orgaan deelt zijn advies mee binnen twee maanden nadat hem het verzoek is gedaan door de bevoegde minister. Bij ontstentenis van een eenparig advies bepaalt de Koning de werken of diensten bij een besluit vastgesteld na overleg in de Ministerraad;
2° opdrachtgever : eenieder die opdracht geeft om tegen een prijs activiteiten uit te voeren of te doen uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te doen uitvoeren;
- iedere onderaannemer ten overstaan van de onmiddellijk na hem komende onderaannemer;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs de aan de aannemer toevertrouwde activiteit of een onderdeel ervan uit te voeren of te laten uitvoeren;
5° inspectie : de ambtenaren die zijn aangewezen om toezicht uit te oefenen op de naleving van deze wet;
6° betrokken werkgever : de aannemer of onderaannemer waarop de schriftelijke kennisgeving in de zin van artikel 49/1 van het Sociaal Strafwetboek betrekking heeft;
7° betrokken werknemers : de werknemers die worden tewerkgesteld door de in 6° bedoelde betrokken werkgever;
8° verschuldigde loon : het loon dat eisbaar is geworden sinds de aanvang van de periode van hoofdelijke aansprakelijkheid zoals bepaald in artikel 35/3, § 4, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 67, 022; Inwerkingtreding : 16-04-2012>
(2)<W 2013-02-11/13, art. 17, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-31e7c9571f21f9d0ae9f951d (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/2.[1 § 1. De opdrachtgevers, aannemers en onderaannemers die voor de in artikel 35/1, § 1, 1°, bepaalde activiteiten een beroep doen op één of meerdere aannemers of onderaannemers, en die overeenkomstig artikel 49/1 van het Sociaal Strafwetboek door de inspectie, schriftelijk in kennis worden gesteld van de omstandigheid dat hun aannemers of de na hun aannemers komende onderaannemers, op zwaarwichtige wijze tekortschieten in hun verplichting om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben, zijn, in de mate en gedurende de periode zoals bepaald in artikel 35/3, hoofdelijk aansprakelijk voor de betaling van het loon aan de betrokken werknemers.
§ 2. Zonder afbreuk te kunnen doen aan de bepalingen in [2 deze afdeling]2, kan de Koning voor de betrokken sectors bepalen waaraan de contractuele afspraken tussen de opdrachtgevers, aannemers en onderaannemers die in hun onderlinge rechtsverhoudingen de gevolgen regelen van de in het paragraaf 1 bedoelde kennisgeving, moeten voldoen. Het voormeld koninklijk besluit wordt genomen op eenparig advies van het bevoegde paritair comité of subcomité, of bij ontstentenis van bevoegd of werkend comité, van de Nationale Arbeidsraad. Bij ontstentenis van eenparig advies kan het voormeld besluit slechts worden genomen dan na overleg in de Minsterraad.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 68, 022; Inwerkingtreding : 16-04-2012>
(2)<W 2013-02-11/13, art. 18, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-e34ea3dbf9bf6a18984deb67 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/3. [1 § 1. De in artikel 35/2 bedoelde hoofdelijk aansprakelijkheid houdt in dat de hoofdelijk aansprakelijke gehouden is om onverwijld over te gaan tot betaling aan de betrokken werknemers, van het in § 2 bepaalde loon, wanneer hij hiertoe door middel van een aangetekend schrijven wordt aangemaand, hetzij door één der betrokken werknemers, hetzij door de inspectie.
§ 2. Wanneer de hoofdelijk aansprakelijke rechtstreeks door één der betrokken werknemers wordt aangesproken, heeft de hoofdelijke aansprakelijkheid steeds betrekking op het nog niet betaalde gedeelte van het verschuldigd loon.
Indien de hoofdelijk aansprakelijke bewijst dat de arbeidstijd die de betrokken werknemer heeft besteed in het raam van de activiteiten die hij hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers laat uitvoeren, beperkt is tot een welbepaald aantal uren, dan heeft de hoofdelijke aansprakelijkheid slechts betrekking op het met deze prestaties overeenstemmend niet-betaalde gedeelte van het verschuldigd loon.
Indien de hoofdelijke aansprakelijke bewijst dat de betrokken werknemer geen prestaties heeft geleverd in het raam van de activiteiten die hij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren, is hij niet hoofdelijk gehouden tot betaling van het loon van de betrokken werknemer.
§ 3. Wanneer de hoofdelijk aansprakelijke wordt aangesproken tot betaling van het loon, door de inspectie, dan heeft de hoofdelijke aansprakelijkheid enkel betrekking op het niet betaalde gedeelte van het verschuldigd loon dat overeenstemt met de prestaties geleverd in het raam van de activiteiten die hij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren.
Wanneer echter niet kan vastgesteld worden welke prestaties de betrokken werknemers hebben geleverd in het raam van de werken die de hoofdelijk aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers laat uitvoeren, dan heeft de hoofdelijke aansprakelijkheid betrekking op de betaling aan elke betrokken werknemer die is vermeld op een lijst die samen met de in § 1 bedoelde aanmaning wordt overgemaakt door de inspectie, van een percentage van een door de Koning bepaald minimumloon. Dit percentage is gelijk aan het aandeel, die de activiteiten die door de betrokken werkgever worden uitgevoerd in het raam van de opdracht die de hoofdelijk aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren, vertegenwoordigen in de omzet van de betrokken werkgever gedurende een door de Koning bepaalde referteperiode.
§ 4. De periode gedurende dewelke de hoofdelijke aansprakelijkheid geldt, wordt door de inspectie bepaald in de in artikel 35/2 van deze wet bedoelde kennisgeving. Deze periode vangt aan na het verstrijken van 14 werkdagen na de kennisgeving en kan niet langer zijn dan één jaar.
§ 5. De artikelen 1200 tot 1216 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 69, 022; Inwerkingtreding : 16-04-2012>
```

### wage-protection-act-1965 p-0825a276545db2d160f51212 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/4. [1 De betrokken werkgever stelt alle betrokken werknemers in kennis van de door de inspectie conform artikel 49/1 van het Sociaal Strafwetboek verrichte kennisgeving, door op iedere plaats waar hij werknemers tewerkstelt een afschrift van deze kennisgeving aan te plakken.
De personen aan wie de in het eerste lid bedoelde kennisgeving wordt gericht, dienen een afschrift van de ontvangen kennisgeving aan te plakken op de plaats van de uitvoering van de activiteiten die zij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laten uitvoeren.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 70, 022; Inwerkingtreding : 16-04-2012>
```

### wage-protection-act-1965 p-884bfd70ec0612316e6a6395 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/5.[1 [2 deze afdeling]2 is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in artikel 35/1 vermelde activiteiten uitsluitend voor privédoeleinden laat uitvoeren.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 71, 022; Inwerkingtreding : 16-04-2012>
(2)<W 2013-02-11/13, art. 19, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-433d4c863fb9dd2bd1537b1d (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6. [1 Voor de toepassing van de artikelen 3 tot 6, 13 tot 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke voor zover en in de mate waarin deze overeenkomstig het in artikel 35/3, § 1, werd aangemaand tot betaling van het loon, gelijkgesteld met de werkgever. Vanaf de vijfde werkdag na verzending van de aanmaning zijn de in artikel 10 van deze wet bedoelde intresten verschuldigd.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 72, 022; Inwerkingtreding : 16-04-2012>
Afdeling 1/1. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid van de rechtstreekse contractant, in geval van activiteiten in de bouwsector]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 12, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-477ee77ee1ebe7f5952ea077 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6/1. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° activiteiten in de bouwsector : de werken of diensten vermeld :
- in het koninklijk besluit dat de bevoegdheid bepaalt van het Paritair Comité voor het bouwbedrijf;
- in het koninklijk besluit dat de bevoegdheid bepaalt van respectievelijk het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor de schoonmaak, het Paritair Comité voor de stoffering en de houtbewerking en het Paritair Subcomité voor de elektriciens : installatie en distributie, en die tevens worden beschouwd als werken in onroerende staat in de zin van artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° rechtstreekse contractant : de opdrachtgever, de aannemer en de intermediaire aannemer, hoofdelijk aansprakelijk binnen de beperkingen en voorwaarden vastgesteld door deze afdeling;
3° opdrachtgever : eenieder die aan een aannemer opdracht geeft om tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren;
4° aannemer : eenieder die er zich jegens een opdrachtgever rechtstreeks toe verbindt om tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren ten voordele van deze opdrachtgever;
5° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemer;
6° onderaannemer : eenieder die er zich jegens, naargelang het geval, een aannemer of een intermediaire aannemer rechtstreeks toe verbindt, in welk stadium ook, tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren die toevertrouwd zijn aan deze aannemer of deze intermediaire aannemer;
7° inspectie : de ambtenaren die zijn aangewezen om toezicht uit te oefenen op de naleving van deze wet;
8° gemelde werkgever : de tewerkstellende aannemer of de tewerkstellende onderaannemer op wie de in artikel 49/3 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving betrekking heeft;
9° verschuldigd loon : het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 13, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-08cfdeda32c2e168b23f75e1 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6/2. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid van de rechtstreekse contractant in geval van activiteiten in de bouwsector bedoeld in artikel 35/6/3 uitsluitend geregeld door deze afdeling.
De artikelen 1200 tot 1216 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-d547d9837a930b09b7cb8436 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6/3. [1 § 1. De opdrachtgever die voor activiteiten in de bouwsector een beroep doet op een aannemer is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht voor die opdrachtgever.
In afwijking van het eerste lid is de opdrachtgever niet hoofdelijk aansprakelijk, indien hij in het bezit is van een schriftelijke verklaring, ondertekend door hem en door zijn aannemer, waarin :
- genoemde opdrachtgever aan zijn aannemer de coördinaten meedeelt van de internetsite van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg waarin de inlichtingen betreffende het verschuldigd loon zijn opgenomen, en;
- de aannemer van genoemde opdrachtgever bevestigt dat hij het verschuldigd loon aan de werknemers van deze aannemer betaalt en zal betalen.
In afwijking van het tweede lid is de opdrachtgever, die voor activiteiten in de bouwsector een beroep doet op een aannemer, hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht voor die opdrachtgever en dat overeenstemt met de arbeidsprestaties verricht vanaf het verstrijken van een termijn van 14 werkdagen die aanvangt op het ogenblik waarop deze opdrachtgever kennis heeft van het feit dat zijn aannemer niet het volledig of gedeeltelijk loon betaalt dat verschuldigd is aan de werknemers van dezelfde aannemer. Dergelijke kennis is, onder andere, bewezen wanneer de opdrachtgever in kennis gesteld wordt door de inspectie overeenkomstig artikel 49/3 van het Sociaal Strafwetboek.
Deze paragraaf is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die activiteiten in de bouwsector uitsluitend voor privédoeleinden laat uitvoeren.
§ 2. De aannemer, bij gebrek aan keten van onderaannemers, of de intermediaire aannemer, in geval van een dergelijke keten, die voor activiteiten in de bouwsector een beroep doen op een onderaannemer zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze onderaannemer en dat overeenstemt met de arbeidsprestaties die de betrokken werknemer heeft verricht, naargelang het geval, voor die aannemer of voor die intermediaire aannemer.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk indien zij in het bezit zijn van een schriftelijke verklaring, ondertekend door hen en door hun onderaannemer, waarin :
- naargelang het geval, genoemde aannemer en genoemde intermediaire aannemer aan hun onderaannemer de coördinaten meedelen van de internetsite van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg waarin de inlichtingen betreffende het verschuldigd loon zijn opgenomen, en;
- de onderaannemer van genoemde aannemer of genoemde intermediaire aannemer bevestigt dat hij het verschuldigd loon aan zijn werknemers betaalt en zal betalen.
In afwijking van het tweede lid zijn de aannemer, bij gebrek aan een keten van onderaannemers, en de intermediaire aannemer, in geval van een dergelijke keten, die voor activiteiten in de bouwsector een beroep doen op een onderaannemer, hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze onderaannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht, naargelang het geval, voor die aannemer of voor die intermediaire aannemer en dat overeenstemt met de arbeidsprestaties verricht vanaf het verstrijken van een termijn van 14 werkdagen die aanvangt op het ogenblik waarop zij kennis hebben van het feit dat hun onderaannemer niet het volledige of gedeeltelijke loon betaalt dat verschuldigd is aan deze werknemer. Dergelijke kennis is, onder andere, bewezen wanneer de aannemer en de intermediaire aannemer in kennis gesteld worden door de inspectie overeenkomstig artikel 49/3 van het Sociaal Strafwetboek.
§ 3. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 16, 18 en 23, worden de hoofdelijk aansprakelijke personen, bedoeld in dit artikel, gelijkgesteld met de werkgever.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 15, 027; Inwerkingtreding : 30-12-2016>
```

### joint-liability-construction-royal-decree-2013-08-17 p-434a30c22d22821c1eb07926 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Tekst
```

### joint-liability-construction-royal-decree-2013-08-17 p-120f6559aab1deded16c9559 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Artikel 1. De activiteiten bedoeld in artikel 35/1, § 1, 1°, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, zijn de werken of diensten die zijn vermeld in het koninklijk besluit dat de bevoegdheid regelt van het Paritair Comité voor het bouwbedrijf.
```

### joint-liability-construction-royal-decree-2013-08-17 p-d9f7cc291904d3bd1a2dce65 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 2. Het minimumloon bedoeld in artikel 35/3, § 3, tweede lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers is het loon waarop de werknemer, bedoeld in hetzelfde artikel 35/3, § 3, tweede lid, recht heeft op basis van de collectieve arbeidsovereenkomst gesloten in het paritair comité of subcomité waaronder hij ressorteert.
```

### joint-liability-construction-royal-decree-2013-08-17 p-da27e6aa3bdbf33fe16372f8 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 3. De referteperiode bedoeld in artikel 35/3, § 3, tweede lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is één jaar voorafgaand aan de kennisgeving bedoeld in artikel 49/1 van het Sociaal Strafwetboek, zonder echter verder te kunnen teruggaan dan de aanvang van de werken die de hoofdelijke aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, heeft laten uitvoeren.
```

### joint-liability-construction-royal-decree-2013-08-17 p-2fc8f4ce92b65fa1747b88b6 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 4. Dit besluit treedt in werking op 1 september 2013.
```

### joint-liability-construction-royal-decree-2013-08-17 p-8aa2b635b43ec2060672ff7c (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 augustus 2013.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### joint-liability-construction-royal-decree-2013-08-17 p-00f67f60fe9ea0b1d7dcd3a6 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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
Dossiernummer : 2013081718
Naar boven
Naar boven
```

### joint-liability-construction-royal-decree-2013-08-17 p-5b4d24ed97a4e2b2c0e96332 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Titel
2013204386
17 AUGUSTUS 2013. - Koninklijk besluit tot uitvoering van de artikelen 35/1 en 35/3 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers met betrekking tot de hoofdelijke aansprakelijkheid voor de betaling van het loon in het kader van bepaalde activiteiten uitgevoerd in de bouwsector
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 28 augustus 2013
Nummer: 2013204386
bladzijde: 56750
Dossiernummer: 2013-08-17/18
Inwerkingtreding : 1 september 2013
```

### joint-liability-construction-royal-decree-2013-08-17 p-515dc08a8c6c9ccecd28a31a (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Inhoudstafel
```

### welfare-act-1996 p-7539432177eda8ac7b5ef42b (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. 32quinquies. <W 2007-01-10/33, art. 6, 015; Inwerkingtreding : 16-06-2007> De werkgever waakt er over dat de werknemers die, bij de uitvoering van hun werk, het voorwerp zijn geweest van een daad van geweld, gepleegd door andere personen dan deze bedoeld in artikel 2, § 1, van de wet en die zich op de arbeidsplaats bevinden, een passende psychologische ondersteuning krijgen van gespecialiseerde diensten of instellingen.
Onverminderd de toepassing van andere wettelijke bepalingen, draagt de werkgever de kosten van de in het eerste lid bedoelde maatregel.
De Koning kan de grenzen bepalen waarbinnen de in het tweede lid bedoelde kosten ten laste zijn van de werkgever.
```

### welfare-act-1996 p-6b449466999ad29f987c99da (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. 32sexies.<W 2007-01-10/33, art. 7, 015; Inwerkingtreding : 16-06-2007> § 1. De werkgever beslist, overeenkomstig de bepalingen vastgesteld in uitvoering van hoofdstuk VI, of de opdrachten die in dit hoofdstuk aan de preventieadviseur worden toegewezen zullen worden uitgevoerd door de interne dienst voor preventie en bescherming op het werk of door een externe dienst voor preventie en bescherming op het werk.
Indien hij de opdrachten toevertrouwt aan de interne dienst voor preventie en bescherming op het werk, wijst hij, na het voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het comité, een preventieadviseur aan die gespecialiseerd is in de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk.
[1 De personen die deel uitmaken van het leidinggevend personeel mogen de functie van gespecialiseerd preventieadviseur niet uitoefenen.]1
Indien geen akkoord wordt bereikt, vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80.
Indien, ingevolge het in het derde lid bedoelde advies, nog steeds geen akkoord wordt bereikt of indien de werkgever minder dan 50 werknemers tewerkstelt, doet de werkgever een beroep op een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk die behoort tot een externe dienst voor preventie en bescherming op het werk.
De werkgever die in zijn interne dienst voor preventie en bescherming op het werk beschikt over een preventieadviseur die gespecialiseerd is inzake de psychosociale aspecten van het werk, waaronder geweld, pesterijen en ongewenst seksueel gedrag op het werk, mag aanvullend een beroep doen op een externe dienst voor preventie en bescherming op het werk.
De preventieadviseur bedoeld in deze paragraaf mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen.
§ 2. [2 De werkgever duidt één of meerdere vertrouwenspersonen aan, na het voorafgaand akkoord van alle leden-vertegenwoordigers van de personeelsleden binnen het Comité.]2
[2 In afwijking van het eerste lid is deze aanduiding niet verplicht voor de werkgever die minder dan 50 werknemers tewerkstelt, tenzij alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hierom verzoeken.
Minstens één van deze vertrouwenspersonen behoort tot het personeel van de werkgever indien:
a) de werkgever 50 of meer werknemers tewerkstelt;
b) de werkgever 20 of meer werknemers tewerkstelt en een beroep doet op een preventieadviseur van een externe dienst voor preventie en bescherming op het werk.]2
[1 Hij verwijdert hen uit hun functie :
1° hetzij op eigen initiatief en na voorafgaand akkoord van alle leden vertegenwoordigers van de personeelsleden binnen het Comité;
2° hetzij op vraag van alle leden vertegenwoordigers van de personeelsleden binnen het Comité en met zijn akkoord.]1
Indien er geen akkoord wordt bereikt over de aanwijzing van de vertrouwenspersoon of de verwijdering uit zijn functie, vraagt de werkgever, onder de voorwaarden en de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar, vooraleer de beslissing te treffen. Indien hij het advies van deze ambtenaar niet volgt, deelt hij eveneens de redenen hiervoor mee aan het comité.
[2 ...]2
De vertrouwenspersonen oefenen hun functie volledig autonoom uit en mogen geen nadeel ondervinden van hun activiteiten als vertrouwenspersoon.
De vertrouwenspersoon mag niet tezelfdertijd de functie van preventieadviseur bevoegd voor de arbeidsgeneeskunde uitoefenen.
[1 De vertrouwenspersoon die deel uitmaakt van het personeel van de onderneming waar hij zijn functie uitoefent kan noch werkgevers- noch personeelsafgevaardigde zijn in de ondernemingsraad of in het Comité voor preventie en bescherming op het werk van die onderneming, noch deel uitmaken van de vakbondsafvaardiging.
```

### welfare-act-1996 p-365f8754641cfcfdd8c6a963 (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
De personen die deel uitmaken van het leidinggevend personeel mogen evenmin de functie van vertrouwenspersoon uitoefenen.]1
De Koning kan de voorwaarden en de nadere regels betreffende de rechtspositie van de vertrouwenspersoon vaststellen.
[1 § 2/1. [2 ...]2]1
[1 § 2/2. [2 De opdrachten van de vertrouwenspersoon kunnen eveneens uitgeoefend worden onder dezelfde voorwaarden als deze bedoeld in § 2, zesde tot tiende lid, door:
1° de preventieadviseur vermeld in § 1;
2° indien er geen vertrouwenspersoon werd aangeduid en onder de voorwaarden bepaald door de Koning: de preventieadviseur van de interne dienst voor preventie en bescherming op het werk bedoeld in artikel 33, § 1, tweede lid, behalve in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever, of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis van een vakbondsafvaardiging, alle werknemers, hiermee niet akkoord gaan.]2]1
[1 § 2/3. Voor de toepassing van deze bepaling, wordt verstaan onder leidinggevend personeel : de personen belast met het dagelijks bestuur van de onderneming of instelling die gemachtigd zijn om de werkgever te vertegenwoordigen en te verbinden, alsmede de personeelsleden, onmiddellijk ondergeschikt aan die personen, wanneer zij eveneens opdrachten van dagelijks bestuur vervullen.]1
§ 3. De Koning bepaalt de opdrachten en de taken van de preventieadviseur en van de vertrouwenspersonen, alsmede de opleiding die nodig is voor de goede uitvoering van hun opdracht
----------
(1)<W 2014-02-28/21, art. 16, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-11-05/04, art. 10, 048; Inwerkingtreding : 01-12-2023>
```

### welfare-act-1996 p-31dc5e51323b004ac8ffea5e (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. 32septies.[1 § 1. Wanneer er feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk ter kennis worden gebracht van de werkgever, treft deze geschikte maatregelen, overeenkomstig de bepalingen van dit hoofdstuk.
Wanneer de ernst van de feiten het vereist, treft de werkgever de nodige bewarende maatregelen.
Indien de werknemer gebruik heeft gemaakt van de procedure bedoeld in artikel 32/2, § 2, derde lid, b, treft de werkgever deze bewarende maatregelen, in voorkomend geval, op basis van de voorstellen van de preventieadviseur bedoeld in artikel 32sexies, § 1, meegedeeld in uitvoering van artikel 32quinquiesdecies, tweede lid, 3°, c, vooraleer deze laatste het advies bedoeld in artikel 32/2, § 2, derde lid, b heeft verstrekt.
§ 2. De preventieadviseur psychosociale aspecten is ertoe gehouden een beroep te doen op de met het toezicht belaste ambtenaar :
1° wanneer de werkgever de nodige bewarende maatregelen bedoeld in § 1 niet treft;
2° wanneer hij, nadat hij zijn advies heeft verstrekt, vaststelt dat de werkgever geen maatregelen of geen geschikte maatregelen heeft getroffen en dat :
a) hetzij er een ernstig en onmiddellijk gevaar voor de werknemer bestaat;
b) hetzij de aangeklaagde de werkgever is of deel uitmaakt van het leidinggevend personeel zoals gedefinieerd in artikel 32sexies, § 2/3.]1
----------
(1)<W 2014-02-28/21, art. 17, 029; Inwerkingtreding : 01-09-2014>
```

### wellbeing-at-work-code-2017 p-dbd901170bab64007c05aeb9 (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-61.De algemene directie HUA gaat na of de aanvraag volledig is en zendt ze vervolgens voor onderzoek, verslag en advies naar de algemene directie TWW.
De instellingen over wie de algemene directie TWW een gunstig advies heeft gegeven met betrekking tot hun aanvraag, worden door de algemene directie HUA opgenomen in de lijst bedoeld in artikel I.3-60, die wordt gepubliceerd door de [1 FOD Werkgelegenheid]1.
Indien, na controle door de algemene directie TWW, en nadat de instelling werd gehoord, blijkt dat deze niet meer voldoet aan de voorwaarden bedoeld in artikel I.3-59 schrapt de algemene directie HUA de betrokken instelling van de lijst bedoeld in artikel I.3-60.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-acca2cf99fb93fa57f759c1e (cited by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-62.[1 Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit, zonder dat de uitoefening van deze opdracht het voorafgaand akkoord vereist van alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, en zonder dat dit het volgen van de opleiding bedoeld in artikel I.3-58 vereist.
Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, niet akkoord gaan.]1
----------
(1)<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. - Overleg - Uitwisseling van informatie
```

### wellbeing-at-work-code-2017 p-9e7e42fc674cb5de7ebdb21e (context by lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1)

```text
Art. I.3-63. De preventieadviseur psychosociale aspecten en de vertrouwenspersoon plegen regelmatig overleg.
Ze hebben het recht en de verplichting alle contacten tussen hen die nodig zijn voor het vervullen van hun opdrachten te onderhouden, inzonderheid door het uitwisselen van de pertinente informatie betreffende hun psychosociale interventies.
```

### wellbeing-at-work-code-2017 p-316f0d4194ac211760e1c1a2 (context by lk-a58aed83-7576-405c-b20f-2c0df588857d)

```text
Art. I.4-82.[1 Er kunnen modellen van formulieren inzake het re-integratietraject op de website van de FOD Werkgelegenheid ter beschikking gesteld worden.]1
----------
(1)<KB 2024-05-12/20, art. 36, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. [1 Bijzondere procedure in het kader van artikel 34 Arbeidsovereenkomstenwet]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 19, 020; Inwerkingtreding : 09-01-2017>
```

### wellbeing-at-work-code-2017 p-7653e162771f7c3918b41c78 (cited by lk-a58aed83-7576-405c-b20f-2c0df588857d)

```text
Art. I.4-82/1.[1 � 1. In toepassing van artikel 34 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gaat de preventieadviseur-arbeidsarts op vraag van de werkgever of van de werknemer na of het voor de werknemer die sinds minstens [2 6]2 maanden ononderbroken arbeidsongeschikt is zoals bedoeld in voornoemd artikel 34, definitief onmogelijk is om het overeengekomen werk te verrichten.
� 2. Zodra de preventieadviseur-arbeidsarts de kennisgeving ontvangt van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, zoals bedoeld in artikel 34, � 2, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, nodigt hij de werknemer uit voor een onderzoek dat ten vroegste 10 kalenderdagen na de kennisgeving plaatsheeft, en voert hij indien nodig een onderzoek van de werkpost uit. De uitnodiging van de preventieadviseur-arbeidsarts maakt melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming.
Als de werknemer 3 keer niet ingaat op de uitnodiging van de preventieadviseur-arbeidsarts in een periode van 3 maanden, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, deelt de preventieadviseur-arbeidsarts dit mee aan de werkgever.
Mits toestemming van de werknemer, kan de preventieadviseur-arbeidsarts overleggen met de behandelend arts van de werknemer, de arts die het geneeskundig getuigschrift heeft opgemaakt, en/of de adviserend arts. Op basis hiervan gaat de preventieadviseur-arbeidsarts na of het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten. Als hij vaststelt dat het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten, neemt hij de medische verantwoording voor deze vaststelling op in het gezondheidsdossier van de werknemer.
De preventieadviseur-arbeidsarts bezorgt zo snel mogelijk, en uiterlijk binnen een termijn van 3 maanden na ontvangst van de kennisgeving, zijn vaststelling aan de werkgever en aan de werknemer door middel van een aangetekende zending, en vermeldt de mogelijkheid om in voorkomend geval een beroep in te stellen tegen deze vaststelling overeenkomstig � 4. Hij vermeldt hierin ook of de werknemer heeft gevraagd de mogelijkheden voor aangepast of ander werk te onderzoeken, en in voorkomend geval eveneens de voorwaarden en modaliteiten voor het aangepast of ander werk, met toepassing van � 3, eerste en tweede lid.
Als de preventieadviseur-arbeidsarts vaststelt dat het voor de werknemer definitief onmogelijk is het overeengekomen werk te verrichten, bezorgt hij deze vaststelling ook aan de adviserend arts.
� 3. Tijdens het onderzoek bedoeld in � 2, geeft de werknemer schriftelijk aan of hij wenst dat de voorwaarden en modaliteiten worden onderzocht waaraan het aangepast of ander werk moet beantwoorden op basis van zijn huidige gezondheidstoestand en mogelijkheden.
Als de preventieadviseur-arbeidsarts heeft vastgesteld dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en als de werknemer dit wenst, neemt de preventieadviseur-arbeidsarts de nodige stappen opgenomen in artikel I.4-73, � 3 tot � 5, om de voorwaarden en modaliteiten te bepalen waaraan het aangepast of ander werk moet beantwoorden, zoals bedoeld in artikel I.4-73, � 4, eerste lid, b), 2�.
Als de werknemer tijdens het onderzoek bedoeld in � 2 heeft aangegeven dat hij niet wenst dat de voorwaarden en modaliteiten voor aangepast of ander werk worden onderzocht, kan hij uiterlijk binnen 7 kalenderdagen na ontvangst van de vaststelling bedoeld in � 2, vierde lid, door middel van een aangetekende zending aan de werkgever en aan de preventieadviseur-arbeidsarts, gemotiveerd vragen dat hij wenst dat de voorwaarden en modaliteiten voor aangepast of ander werk alsnog worden onderzocht. In dat geval nodigt de preventieadviseur-arbeidsarts de werknemer, indien nodig, uit voor een onderzoek van de voorwaarden en modaliteiten van het aangepast of ander werk, en neemt hij de nodige stappen opgenomen in artikel I.4-73, � 3 tot � 5. Hij bezorgt aan de werkgever en aan de werknemer uiterlijk binnen 30 kalenderdagen na ontvangst van de vraag van de werknemer, de voorwaarden en modaliteiten voor het aangepast of ander werk.
In voorkomend geval onderzoekt de werkgever de mogelijkheden voor aangepast of ander werk conform de procedure bepaald in de artikelen I.4-74 tot I.4-78.
� 4. De werknemer die niet akkoord gaat met de vaststelling van zijn definitieve ongeschiktheid voor het overeengekomen werk zoals bedoeld in � 2, kan hiertegen een beroep instellen aan de hand van de procedure bepaald in artikel I.4-80.
� 5. Als de preventieadviseur-arbeidsarts, of de arts sociaal inspecteur in het kader van de beroepsprocedure bedoeld in artikel I.4-80, niet heeft vastgesteld dat de werknemer definitief ongeschikt is voor het overeengekomen werk, kan er een re-integratietraject worden opgestart.]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 19, 020; Inwerkingtreding : 28-11-2022>
(2)<KB 2025-12-17/05, art. 14, 032; Inwerkingtreding : 01-01-2026>
HOOFDSTUK VII. - Het gezondheidsdossier
Afdeling 1. - Doelstellingen
```

### wellbeing-at-work-code-2017 p-319475e52cbc181e01660161 (context by lk-a58aed83-7576-405c-b20f-2c0df588857d)

```text
Art. I.4-83.� 1. Het gezondheidsdossier van de werknemer bestaat uit de opslag van alle relevante informatie betreffende de werknemer die de [1 preventieadviseur-arbeidsarts]1 in staat stelt het gezondheidstoezicht uit te voeren en de doeltreffendheid te meten van de preventie- en beschermingsmaatregelen die in de onderneming individueel en collectief worden toegepast.
� 2. De verwerking van de medische persoonsgegevens en van de blootstellinggegevens voor wetenschappelijk onderzoek, epidemiologische registratie, onderwijs en voortgezette vorming moet gebeuren met eerbiediging van de voorwaarden en de nadere regels bedoeld in [2 de regelgeving die van toepassing is inzake de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 37, 029; Inwerkingtreding : 20-06-2024>
```

### employment-contracts-act-1978 p-978a5b95cc3e44127acf5126 (context by lk-a58aed83-7576-405c-b20f-2c0df588857d)

```text
Art. 33. Het overlijden van de werkgever maakt geen einde aan de overeenkomst. Indien dit overlijden het einde tot gevolg heeft van de activiteit waarvoor de werknemer in dienst is genomen of als de overeenkomst is gesloten met het oog op de persoonlijke medewerking, oordeelt de rechter naar billijkheid of grond tot vergoeding bestaat en bepaalt hij het bedrag ervan.
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (cited by lk-a58aed83-7576-405c-b20f-2c0df588857d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische 
[... 2208 characters]
t resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.]1
----------
(1)<W 2022-10-30/03, art. 3, 107; Inwerkingtreding : 28-11-2022>
(2)<W 2025-12-19/20, art. 35, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (context by lk-a58aed83-7576-405c-b20f-2c0df588857d)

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

### wellbeing-at-work-code-2017 p-c3c119bf2613f85f5adfefef (context by lk-d25ed986-3f29-4f31-ada0-393503b38526)

```text
Art. I.3-3. � 1. De werkgever wiens werknemers bij de uitvoering van hun werk in contact komen met andere personen op de arbeidsplaats, houdt bij de risicoanalyse bedoeld in artikel I.3-1 en het bepalen van de preventiemaatregelen rekening met dit specifieke element.
Met het oog hierop, houdt de werkgever onder meer rekening met de verklaringen van de werknemers die opgenomen zijn in het register van feiten van derden.
Dit register wordt bijgehouden door de vertrouwenspersoon of de preventieadviseur psychosociale aspecten.
Het wordt bijgehouden door de preventieadviseur belast met de leiding van de interne dienst indien de preventieadviseur psychosociale aspecten deel uitmaakt van een externe dienst en er geen enkele vertrouwenspersoon werd aangewezen.
Deze verklaringen omvatten een beschrijving van de feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk die werden veroorzaakt door andere personen op de arbeidsplaats en waarvan de werknemer meent het voorwerp te zijn geweest, evenals de data van die feiten. Ze vermelden de identiteit van de werknemer niet, tenzij deze laatste met de vermelding ervan instemt.
Alleen de werkgever, de preventieadviseur psychosociale aspecten, de vertrouwenspersoon en de preventieadviseur belast met de leiding van de interne dienst hebben toegang tot dit register.
Het wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
De werkgever bewaart de verklaringen inzake de feiten die in het register zijn opgenomen gedurende vijf jaren te rekenen vanaf de dag dat de werknemer deze verklaringen heeft laten optekenen.
� 2. De preventieadviseur psychosociale aspecten brengt een advies uit over de keuze van de gespecialiseerde diensten of instellingen bedoeld in artikel 32quinquies van de wet.
```

### wellbeing-at-work-code-2017 p-816e19a7d111cd8fe662f3ea (cited by lk-d25ed986-3f29-4f31-ada0-393503b38526)

```text
Art. I.3-4. Naast de algemene risicoanalyse bedoeld in artikel I.3-1, kan een risicoanalyse van de psychosociale risico's op het werk gebeuren op het niveau van een specifieke arbeidssituatie waarin een gevaar werd vastgesteld.
Deze risicoanalyse moet worden uitgevoerd wanneer een lid van de hi�rarchische lijn of ten minste ��n derde van de werknemersvertegenwoordigers in het Comit� hierom vragen.
Ze wordt uitgevoerd door de werkgever met medewerking van de werknemers. De werkgever betrekt er de preventieadviseur psychosociale aspecten bij wanneer hij deel uitmaakt van de interne dienst. Bij ontstentenis, betrekt hij er de preventieadviseur psychosociale aspecten van de externe dienst bij wanneer de complexiteit van de situatie het vereist.
Ze houdt rekening met de elementen bedoeld in artikel I.3-1, derde lid.
In de hypothese dat de preventieadviseur psychosociale aspecten niet bij de analyse wordt betrokken, moeten de werknemers de mogelijkheid hebben informatie op een anonieme wijze mee te delen. In de hypothese dat de preventieadviseur psychosociale aspecten bij de analyse wordt betrokken, deelt hij aan de werkgever slechts de anonieme gegevens mee die voortvloeien uit de gesprekken met de werknemers.
```

### wellbeing-at-work-code-2017 p-de024a1eed39250cea4b374f (context by lk-d25ed986-3f29-4f31-ada0-393503b38526)

```text
Art. I.3-5. Op grond van de risicoanalyse bedoeld in artikel I.3-4, treft de werkgever ten aanzien van de specifieke arbeidssituatie de geschikte collectieve en individuele preventiemaatregelen, voor zover hij een impact heeft op het gevaar.
Deze maatregelen worden genomen overeenkomstig artikel I.2-7.
Wanneer de preventieadviseur psychosociale aspecten werd betrokken bij deze analyse, vraagt de werkgever zijn advies alvorens deze maatregelen te treffen.
Hij deelt aan de verzoeker, aan de bij de maatregelen betrokken preventieadviseurs en aan alle andere personen die hij nuttig acht de resultaten mee van de analyse bedoeld in artikel I.3-4 en zijn beslissing met betrekking tot de maatregelen. De resultaten van de risicoanalyse bevatten uitsluitend anonieme gegevens.
```

### wellbeing-at-work-code-2017 p-252f175dc37249be3e81a82a (context by lk-e4b2319f-9bb4-4cb2-99a1-2bbd5f6a87ad)

```text
Art. I.2-24. De werkgever stelt alle werknemers die blootgesteld zijn of kunnen worden aan een ernstig en onmiddellijk gevaar zo spoedig mogelijk in kennis van dat gevaar en van de getroffen of te treffen beschermingsmaatregelen.
Hij neemt maatregelen en geeft instructies aan de werknemers ten einde hen toe te staan, in geval van een niet te vermijden, ernstig en onmiddellijk gevaar, hun activiteit stop te zetten of zich in veiligheid te stellen door de arbeidsplaats onmiddellijk te verlaten.
Hij onthoudt zich ervan, behalve in uitzonderlijke, naar behoren gemotiveerde gevallen, de werknemers te verzoeken hun werk te hervatten in een werksituatie waarin nog een ernstig en onmiddellijk gevaar bestaat.
```

