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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3

- inputSha256: `079cd16aaf502d238978ccb56d8263b5153e27cdcc2376bead2b44c802e80f36`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-6ed197da2adc8ccb9e20bcd7 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (cited), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), wage-protection-act-1965/p-fa4067b01e59c94cc7e9b746 (cited), wage-protection-act-1965/p-888f8acfb006f03cc2aff938 (cited), wage-protection-act-1965/p-703d214a04f4b17b473f04c5 (cited), wage-protection-act-1965/p-1251dd991f9396df77d8b6ff (context), wage-protection-act-1965/p-e754293551c4721f3e247df9 (context), wage-protection-act-1965/p-b09b01a7dbd107609bf7238d (cited), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-ea6425a92b9d4a2cb480f259 (context), economic-law-code-2013/p-d05ad117aced2a9a4cbf50f9 (cited), economic-law-code-2013/p-fe15cea126f232f9e1b5f95e (cited), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), economic-law-code-2013/p-58e4bcff87d3125e364f9e8a (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3","kind":"deadline","title":"Wage Protection Act arts. 27 to 30: wage assignment needs a separate deed; the employer as ceded debtor withholds nothing after the worker's opposition within 10 days and informs the assignee within 5 days; no payment to the assignee while a collective debt settlement suspends the assignment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen tien dagen na de verzending van de in artikel 28,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Op straffe van nietigheid geschieden alle in de artikelen 28,"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bij aangetekende zending, bij deurwaardersexploot"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-703d214a04f4b17b473f04c5","quote":"In geval van verzet roept de overnemer de overdrager bij aangetekende brief"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d05ad117aced2a9a4cbf50f9","quote":"Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-fe15cea126f232f9e1b5f95e","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>"},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot of door middel van een procedure waarbij een informaticatechniek gebruikt wordt"},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Er moet een voorafgaand akkoord tussen de afzender en de ontvanger van de kennisgevingen bestaan opdat een informaticatechniek kan gebruikt worden."},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"De \"procedure waarbij een informaticatechniek wordt gebruikt\" kan pas in werking treden wanneer:"},{"id":"e24","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"in werking is getreden, wat andere overheidsinstellingen of ondernemingen uit de private sector betreft die als gecedeerde schuldenaars optreden."},{"id":"e25","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e26","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e27","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort."},{"id":"e28","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"},{"id":"e29","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e30","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen"},{"id":"e31","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor ov"},{"id":"e32","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor ov"}],"actor":{"text":"The employer as ceded debtor (gecedeerde schuldenaar) of an assigned wage.","evidenceIds":["e5","e6"]},"action":{"text":"Executes a wage assignment only after the assignee's notices, only for the assignable part of the wage and not during a collective debt settlement (see the exceptions); if the worker opposes, informs the assignee and withholds nothing until a justice of the peace validates the assignment.","evidenceIds":["e3","e6","e7","e10","e25","e29"]},"conditions":[{"text":"The assignment must be in a deed separate from the main obligation, on pain of nullity; all notices of arts. 28 and 29 go by registered post or bailiff's writ, on pain of nullity (art. 30, § 1). This includes the worker's opposition and the employer's own notice of it to the assignee, for which no electronic route exists.","evidenceIds":["e1","e2","e8","e9"]},{"text":"Only the assignee's two notices to the employer (art. 28, 2° and 3°) may also go by an electronic procedure, and only with the prior agreement of sender and recipient; where the employer is a private undertaking, that procedure can take effect only once the royal decree setting its detailed rules is in force (art. 30, § 2). Whether such a decree exists was not found in the archive.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"The chapter does not apply (except arts. 34, second paragraph, and 34bis) when the assignment is made in an authentic deed.","evidenceIds":["e11"]},{"text":"This authentic-deed exception does not apply to an assignment made in the framework of a mortgage credit agreement governed by Book VII of the Code of Economic Law: art. VII.147/2, para. 1 (Title 4, Chapter 2, which applies only to mortgage credit) subjects it to arts. 27 to 35 except art. 34, so the separate-deed, opposition and no-withholding rules apply even when the assignment is in an authentic deed. For consumer credit, art. VII.89, para. 1 refers to arts. 27 to 35 without excluding art. 34.","evidenceIds":["e12","e13","e14"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, the effects of assignments of claims are suspended until the settlement plan ends, is rejected or is revoked, also where the worker did not oppose the assignment. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6). The court registry notifies the worker's debtors concerned, such as the employer; from receipt every payment goes into the account that the debt mediator has opened for this, not to the assignee.","evidenceIds":["e25","e26","e27"]},{"text":"Assignable part (Judicial Code, arts. 1409 to 1412): the net monthly wage up to a protected amount cannot be assigned at all, the next slices only in part and only the part above the highest amount without limit. These limits do not apply to an assignment for the maintenance obligations listed in art. 1412. The slices, the indexed amounts and the reduction per dependent child are in lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4.","evidenceIds":["e28","e29","e30"]},{"text":"The wage of a minor cannot be assigned on the basis of a consumer or mortgage credit agreement (Code of Economic Law, arts. VII.89 and VII.147/2; lk-e28fad42-2512-4d0b-b508-050150199e3f).","evidenceIds":["e31","e32"]}],"timing":[{"text":"The worker may oppose within 10 days after dispatch of the assignee's notice under art. 28, 1°; the employer informs the assignee within 5 days after dispatch of the worker's letter.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5, p-83f398a454ce6fc766591b23, p-888f8acfb006f03cc2aff938, p-b09b01a7dbd107609bf7238d, p-fa4067b01e59c94cc7e9b746; p-6599dbc135a0302c7ae14e29 and p-703d214a04f4b17b473f04c5 are context.","Arts. 28 and 31 (p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5) are context.","Out of Flie's scope (payroll); recorded because the employer has duties as ceded debtor.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: both periods of art. 29 run from dispatch ('na de verzending'), now stated in the timing. Coverage gap: the ceded debtor's further duties are not recorded in this or any other proposition: art. 32 (p-95214bec1a16b8573d9308c1; when the employment ends before the deductions reach the amount of a validated assignment, send the notice of art. 31, second paragraph, to the assignee with the total withheld) and art. 33 (p-e754293551c4721f3e247df9; when the employment ends before the amount is reached or when it is reached, give the worker a statement of the periodic deductions and the total).","LR5 improvement 2026-12-15: added the carve-out of Code of Economic Law art. VII.147/2, para. 1 (mortgage credit; arts. 27 to 35 apply except art. 34, so the authentic-deed exception does not) and the contrast with art. VII.89, para. 1 (consumer credit; art. 34 not excluded), with evidence e12 to e14; both articles are recorded in lk-e28fad42-2512-4d0b-b508-050150199e3f. Whether a given credit agreement is mortgage or consumer credit, and the form in which a particular assignment was made, are facts this record does not decide. Related provision not used as evidence: Civil Code art. 5.183 (civil-code-book-5-obligations-2022, p-5d96c4b317ced013d2f01e8e) applies to an assignment of income 'onverminderd' arts. 27 to 35 and requires a notice to the assignor with the dependent-child declaration form."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-01","evidenceIds":["e15","e16","e17","e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.147/2, Art. 27, Art. 28, Art. 29, Art. 30, Art. 31, Art. 34, Art. VII.2, Art. VII.89. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-24408323-d8ea-4863-bf50-2b201af34679

- inputSha256: `702bb65ddd369ed33bb94581083d6d9f6bb20de32557a864b7a50de56442e6b7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c802d3517209b09f3bb7fae9 (context), wellbeing-at-work-code-2017/p-99eee061294d1ca3cbfbc025 (cited), wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (context), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (cited), wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (cited), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (cited), wellbeing-at-work-code-2017/p-f83c51610148bbdf1f32407a (context), wellbeing-at-work-code-2017/p-71df9f8316b0b7b1d33e37b7 (cited), wellbeing-at-work-code-2017/p-876db8aa10d23150e6182680 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (context), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (cited), wellbeing-at-work-code-2017/p-edfe05816aedea4d060a41fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24408323-d8ea-4863-bf50-2b201af34679","kind":"prohibition","title":"Young workers (persons aged 15 to 18 no longer in full-time compulsory schooling, and at any age apprentices, persons in a training pathway, pupils or students whose programme includes work, and student workers) may not do work considered dangerous, such as work beyond their physical or psychological capacity, exposure to toxic, carcinogenic, mutagenic or reprotoxic substances, ionising radiation, accident risks they cannot recognise or avoid, or extreme cold, heat, noise or vibration, and in any case the agents, processes and places in annex X.3-1 points A, B and C (Codex arts. X.3-2 and X.3-8), subject to the exceptions below; student workers have a further ban on motorised handling equipment (art. X.3-11/1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de proc"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke blootstelling aan ioniserende straling meebrengen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"en werkzaamheden bedoeld in punt B van de bijlage X.3-1;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"deze personen zijn tenminste 16 jaar oud;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"zijn onontbeerlijk voor hun beroepsopleiding;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen zijn tenminste 18 jaar oud;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2,"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10,"}],"actor":{"text":"Employer of young workers within the meaning of art. X.3-2, 1°, or of trainees within the meaning of art. X.4-2, 1°.","evidenceIds":["e1","e17","e32"]},"action":{"text":"Do not let young workers perform dangerous work, such as work beyond their capacity, exposure to toxic or carcinogenic substances, substances causing hereditary genetic changes, harming the foetus or with other chronic harmful effects, ionising radiation, accident risks they are unlikely to recognise or avoid, or extreme cold, heat, noise or vibration; the ban applies in any case to the agents (annex X.3-1 point A), processes and activities (point B) and places (point C) of annex X.3-1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"'Young workers' (jongeren op het werk) means, for Title X.3 (art. X.3-2, 1°): a) any person aged 15 to 18 no longer subject to full-time compulsory schooling who works under an employment contract or otherwise under another person's authority; b) any person no longer subject to full-time compulsory schooling employed under an apprenticeship contract (leerovereenkomst); c) any person no longer subject to full-time compulsory schooling who works under an agreement within a training pathway; d) a pupil or student whose programme of study includes a form of work performed in the educational institution; e) a student worker employed under a student employment contract (title VII of the Act of 3 July 1978 on employment contracts). Only category a) has an age bound in the definition; categories b) to e) are covered whatever the person's age.","evidenceIds":["e17","e18","e19","e20","e21","e22"]},{"text":"Trainees (stagiairs) are covered as well, although category d) speaks only of work performed in the educational institution: for a pupil or student who works with an employer under a learning programme of an educational institution, that employer applies art. X.3-8 and the exception of art. X.3-10, § 2 when it sets the prevention measures (arts. X.4-2 and X.4-3; see lk-3207f2db-aa03-433b-9a2d-46a343529e03).","evidenceIds":["e32","e33"]}],"exceptions":[{"text":"Under conditions, the ban does not apply to young workers of category a) who are at least 16, to apprentices, persons in a training pathway and pupils or students (categories b, c and d) for whom the activity is indispensable for their vocational training (art. X.3-10), or to student workers of at least 18 whose field of study matches the work (art. X.3-11). The full conditions, among them training, checked prevention measures and an experienced worker present, are in lk-ebfe48db-89f9-4599-bfdc-b71b168c6271. For student workers the separate ban of the next exception remains.","evidenceIds":["e13","e14","e15","e16","e31"]},{"text":"Art. X.3-11 lifts only the ban of art. X.3-8. Student workers (category e), whatever their age, remain banned by art. X.3-11/1 from operating motorised equipment for moving, lifting, stacking, storing or de-storing loads or for loading and unloading lorries, in undertakings and warehouses and at places used periodically or temporarily for events. Under the conditions of that article they may operate only a platform truck or pallet truck from 18, or a pedestrian-controlled pallet truck limited to 6 km/h from 16 (see lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a).","evidenceIds":["e26","e27","e28","e29","e30"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-99eee061294d1ca3cbfbc025 (Art. X.3-8), p-756750023d19028d94712db4 (Art. X.3-10), p-62176f84d4d93e814357c1a1 (Art. X.3-11), p-71df9f8316b0b7b1d33e37b7 (Art. X.3-2, definitions), p-016aa41f3613553dd0a09e31 (Art. X.3-11/1), p-56cafdfa486867570ea6d84a (Art. X.4-2), p-a285b3ee1871242eaedecc3d (Art. X.4-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex X.3-1 (the lists that cover many construction activities) was not read: the archived consolidation does not reproduce it (it refers to the Belgian Official Gazette of 2 June 2017, p. 61209). Flie must not guess which tasks are listed. A warning when a worker the company has marked as a young worker in one of the categories of art. X.3-2, 1° (not by age alone) is planned on a task the company marks as dangerous is a product choice; it must not be presented as a legal check.","LR5 improvement 2026-12-10: added the definition of young workers from art. X.3-2, 1° (categories a to e; only a) is age-bound); the ban is not an under-18 test; the title now reads the first-paragraph list as examples ('such as'), as the text's 'zoals' does.","Art. X.3-11/1 speaks of \"the undertakings or warehouses\" and event places; whether a temporary construction site away from the undertaking is an \"undertaking\" in that sense is not settled in the text.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e23","e24","e25","e30"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3-8, Art. X.3-11, Art. X.3-10, Art. X.3-11/1, Art. X.3-2, Art. X.4-2, Art. X.4-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b

- inputSha256: `9753f79bfc70c0fbaf49f00746c209d57c56a64f9614cd4281e30465b8458b6f`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9ca659de096cfdfe95754c5d (context), working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (cited), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (context), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1ea2a507e3b9dcb48af084cb (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-b060974586b762e32d80d022 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-83181012a7fff3f224768663 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1fe24f168e6365ff68bd7a4c (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-50c6858ad1242728934af20a (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-59fc50737c7e2bce64c8bf48 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-8a5e4cfb121c67da9d3099f1 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b","kind":"definition","title":"Royal decree of 10 June 2001 art. 20: public holiday during the employment contract (paid absence under the Public Holidays Act) and public holiday after the contract ends (wage due under art. 14 of the royal decree of 18 April 1974)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"\"de feestdag tijdens de arbeidsovereenkomst\" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met uitzondering van de feestdag bedoeld in artikel 22;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"zonder onderbreking die aan hem is toe te schrijven"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"artikel 13, § 2, van het koninklijk besluit van 18 april 1974"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974"},{"id":"e14","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"de werkgevers en de arbeiders van de ondernemingen die onder de"},{"id":"e15","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e16","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"1 januari en Kerstmis worden de periodes van veertien en dertig dagen,"},{"id":"e17","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen\ngebracht."},{"id":"e18","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e19","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van"},{"id":"e20","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze"},{"id":"e21","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-59fc50737c7e2bce64c8bf48","quote":"overgenomen collectieve arbeidsovereenkomst van 10 april 2008,"},{"id":"e22","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-8a5e4cfb121c67da9d3099f1","quote":"6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers declaring public holidays for social security.","evidenceIds":["e1"]},"action":{"text":"Declare a public holiday during the contract as an absence under the Public Holidays Act of 4 January 1974 with the normal wage, and a public holiday after the end of the contract as a day for which the employer owes wage under art. 14 of the royal decree of 18 April 1974 (for PC 124 workers with a longer period for 25 December and 1 January, see exceptions).","evidenceIds":["e1","e2","e16","e17"]},"conditions":[{"text":"The Report distinguishes four kinds: public holiday during the contract, replacement day (art. 21), public holiday or replacement day during temporary unemployment (art. 22) and public holiday after the end of the contract.","evidenceIds":["e5"]},{"text":"Art. 14 of the royal decree of 18 April 1974 (subject to the exceptions below): the employer still owes the wage for one public holiday falling in the fourteen days after the end of the contract where the worker stayed in service, without interruption attributable to the worker, for fifteen days to one month, and for the public holidays falling in the thirty days after the end where the worker stayed in service, without such interruption, for more than one month. Days on which work is usually not done do not interrupt these periods and count towards their length.","evidenceIds":["e7","e6","e10","e11"]}],"exceptions":[{"text":"A public holiday or replacement day falling in a period of temporary unemployment for which the employer owes wage under art. 13, § 2 of the royal decree of 18 April 1974 is defined separately (art. 22); art. 20, 1° covers the absence with normal wage under arts. 9, 11, 12 and 13, § 1 of that decree.","evidenceIds":["e3","e4","e12","e13"]},{"text":"Art. 14 does not apply where the worker ends the contract without urgent reason or the employer ends it for urgent reason (except an end following a strike), and the duty stops as soon as the worker starts working for a new employer.","evidenceIds":["e8","e9"]},{"text":"Construction (PC 124), workers (arbeiders) only: for the pay for the public holidays of 1 January and Christmas, the periods of 14 and 30 days of art. 14, first paragraph, 1° and 2°, are 60 days (art. 2 of the collective agreement of 10 April 2008, no. 87941/CO/124, made generally binding by the royal decree of 24 October 2008). The agreement changes only these periods: the length-of-service conditions, the limit of one holiday for 15 days to one month of service and the exceptions of art. 14 stay as they are, and the other public holidays keep the 14 and 30 days. See lk-29e349ed-9058-46d9-b9e7-bf8926cee4be.","evidenceIds":["e14","e15","e16","e17","e21"]}],"timing":[{"text":"The PC 124 agreement is in force from 1 May 2008 (first applied to Christmas 2008) for an indefinite period. Its royal decree was published in the Belgian Official Gazette of 28 January 2009; the general binding force runs from 1 May 2008, less than one year before that publication (art. 32 of the Act of 5 December 1968).","evidenceIds":["e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"One public holiday within fourteen days after the end (service of fifteen days to one month); all public holidays within thirty days after the end (service of more than one month). In PC 124, for workers (arbeiders) and only for 25 December and 1 January: 60 days in both cases.","evidenceIds":["e7","e6","e16","e17"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-552098d552bba887c88bed4a, p-dbe47cd5b70a99de4907cc79). Art. 22 (p-58507b0d92d4972d5cb7cae8) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 14 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read and is now in the claims. The Public Holidays Act itself (public-holidays-act-1974) was not re-read for the wage during the contract; the amount of the holiday wage is not set out here.","PC 124 agreement no. 87941/CO/124: no later agreement that ends or replaces it was found in the archive; a notice of termination was not checked. It does not cover white-collar employees (bedienden). Art. 20, 2° names only art. 14 of the royal decree of 18 April 1974; that a holiday paid in the longer PC 124 period is declared in the same way follows from the agreement changing the periods of that article, but no text read says so expressly.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: public holidays and holidays falling in temporary unemployment could be separate calendar or absence types in exports; Flie must not compute holiday pay.","LR5 improvement 2026-12-11: the art. 14 condition now states the uninterrupted-service requirement and the counting of days usually not worked, and the art. 22 exception names art. 13, § 2 (art. 20, 1° covers art. 13, § 1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be

- inputSha256: `f50f0c5a141e374e8decf2348b53a1e0d86795d63a401e06de4b61e3cbb389da`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), programme-act-2022-12-26/p-2751d491bbf7b924a6bd4afb (context), programme-act-2022-12-26/p-d259e16e615a1422b00fd75e (cited), programme-act-2022-12-26/p-4f0bd50622b2b476eb55b328 (context), rva-infosheet-e21-construction-economic-causes/p-4dbb4eea20586f59023f1f6a (context), rva-infosheet-e21-construction-economic-causes/p-15646291b41d4a0fc3a6de8c (cited), rva-infosheet-e21-construction-economic-causes/p-59f30736457c4763b6ec06b2 (context), pc124-cao-2014-06-12-board-lodging/p-57d30f23caee3e38c50c9fd8 (context), pc124-cao-2014-06-12-board-lodging/p-9bbe38192263c541a949bcf6 (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (cited), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), social-security-act-1969/p-35f4577aaa34a59e285a205a (context), social-security-act-1969/p-e1d9374d5a02c4b78b0c6158 (cited), social-security-act-1969/p-9552b0ce95cba5d65e815e13 (context), judicial-code-part-5-seizure-1967/p-3b0566f3d0900b5922b51380 (context), judicial-code-part-5-seizure-1967/p-4911d46653085f38af8a1eb3 (cited), judicial-code-part-5-seizure-1967/p-85c9f15e2b233a0bf703ac4c (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (context), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), work-rules-act-1965/p-b7666f49430ee2ba2d624a82 (context), work-rules-act-1965/p-2b5a10c4824fcdd6bcf8c73b (cited), work-rules-act-1965/p-6ae8df0f967e47c7af5eac72 (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (cited), employment-contracts-act-1978/p-8ba0eb4520ceea1dc8d2f0ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be","kind":"threshold","title":"Wage Protection Act art. 23: only listed deductions (tax, social security, fines under the work rules, damages under art. 18 Employment Contracts Act, cash advances, guarantee, flexitime overpayment) and in total at most one fifth of the net cash wage; no later recovery of social-security contributions not withheld in time; seizure and assignment of wages follow their own limits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Op het loon van de werknemer mogen alleen in mindering worden gebracht:"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de krachtens het werkplaatsreglement opgelegde geldboeten;"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de voorschotten in geld verstrekt door de werkgever;"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de gestelde borg voor het nakomen der verplichtingen van de werknemer;"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"mag niet meer bedragen dan "},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"n vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"vrijwillig zijn dienstbetrekking heeft be"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon."},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-d259e16e615a1422b00fd75e","quote":"De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon."},{"id":"e16","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen."},{"id":"e17","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-9bbe38192263c541a949bcf6","quote":"tieve kost wordt terugbetaald door de werknemer, in-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-cf93a8d426df4a629ab9b45f","quote":"ontslagen wordt om dringende redenen, dan dient hij"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e22","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten."},{"id":"e23","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-4911d46653085f38af8a1eb3","quote":"kan bij deurwaardersexploot uitvoerend beslag onder derden leggen, op de bedragen en zaken die deze aan zijn schuldenaar verschuldigd zijn."},{"id":"e24","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"},{"id":"e25","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e26","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen"},{"id":"e27","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde"},{"id":"e28","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e29","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst."},{"id":"e30","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-2b5a10c4824fcdd6bcf8c73b","quote":"Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden."},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden."},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May deduct from the wage only (subject to the conditions and exceptions below): tax and social-security withholdings (social-security contributions only at the proper time) and contributions to supplementary social-security schemes; fines imposed under the work rules; damages owed under art. 18 of the Employment Contracts Act; cash advances; a guarantee for the worker's obligations; and flexitime overpayments not recovered by the end of the reference period or contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e22"]},"conditions":[{"text":"On the competent joint committee's proposal the King may allow a worker's contribution for the in-kind benefits listed in art. 6 to be deducted from the wage (paragraph inserted with effect from 15 February 2018; not for third-country seasonal workers paying rent for housing arranged by or through the employer).","evidenceIds":["e12","e13"]},{"text":"A withholding from the net wage that stands outside the list of art. 23: under art. 53, second paragraph, of the Programme Act of 26 December 2022, an employer that wrongly put a worker on temporary unemployment, and must therefore pay the normal wage and repay the benefits to the RVA under art. 54, may withhold the net amount of those benefits from the net wage owed to the worker. RVA's construction leaflet E21 (guidance, not law) says the same. Neither text links this withholding to art. 23 or to its one-fifth limit.","evidenceIds":["e15","e16"]},{"text":"The PC 124 collective agreement of 12 June 2014 on various working conditions (123026/CO/124, arts. 6 and 7; made generally binding by the royal decree of 10 April 2015, Gazette of 29 April 2015, and concluded for an indefinite period) makes the worker pay back the administrative cost of the drivers' medical selection when he leaves voluntarily or is dismissed for serious cause within the year, and part of the cost of the tachograph card when that happens within five years. The agreement does not say that the sum may be taken from the wage, and art. 23 does not list such a repayment.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Three of the listed deductions have a condition of their own in another Act. Fines: the total of the fines per day may not exceed one fifth of the daily wage (Work Rules Act of 8 April 1965, art. 18; lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d). Damages under art. 18 of the Employment Contracts Act: only if agreed with the worker after the facts or fixed by the court. Guarantee: only as a collective agreement provides, placed in deposit within fifteen days after it is withheld, and at most six months' wage (Employment Contracts Act, art. 23; lk-2854b3fe-092b-43b2-b0d8-8599fbce8693).","evidenceIds":["e32","e33","e34","e35","e36"]}],"exceptions":[{"text":"The one-fifth limit does not apply when the worker committed fraud or left voluntarily before settling art. 18 damages.","evidenceIds":["e10","e11"]},{"text":"Social-security contributions not withheld in time: the employer may not recover from the worker the worker's contribution that it failed to withhold at the proper time (Act of 27 June 1969, art. 26; lk-f7cb73bd-ec84-418a-a547-8644c449450b), so it may not deduct such arrears from a later wage.","evidenceIds":["e22"]},{"text":"Seizure or assignment of the wage: what the employer must pay to a third party because the wage is seized or validly assigned is not a deduction listed in art. 23, and its one-fifth limit is not the limit for it. Judicial Code arts. 1409 to 1412 set the part of the net monthly wage that can be seized or assigned: nothing up to a protected amount, a limited share of the next slices and everything above the highest amount, with a reduction per dependent child (lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4). Those limits do not apply to seizure or assignment for the maintenance obligations listed in art. 1412, or where the wage must be paid to the spouse or another beneficiary under the provisions listed there. For the procedure of an assignment see lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3.","evidenceIds":["e23","e24","e25","e26","e27","e28"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended; from receipt of the registry's notice the employer pays every sum due to the worker into the account that the debt mediator has opened for this.","evidenceIds":["e29","e30","e31"]}],"quantities":[{"text":"The total of the deductions 'referred to in the preceding paragraphs' may not exceed one fifth of the cash wage due at each payment, taken after the withholdings for tax, social security and supplementary social-security schemes.","evidenceIds":["e14","e8","e9"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-3f69170cd77c1eb8dee69627.","The one-fifth cap is understood here as covering the deductions other than the tax, social-security and supplementary-scheme withholdings of 1°, because the base is the cash wage after those withholdings; the text itself says 'the deductions referred to in the preceding paragraphs' and that reading was not checked against case law or guidance. No royal decree allowing a worker's contribution for in-kind benefits was checked.","Overlap: lk-8b0a87cc-42ef-4b49-a13b-c027e380c181 cites this article as context for recovering overpaid holiday pay; this proposition records the general deduction rule.","9 December 2026, later saved texts: RVA leaflet E21 (rva-infosheet-e21-construction-economic-causes, guidance, not law) and the PC 124 agreement of 12 June 2014 (pc124-cao-2014-06-12-board-lodging) were read and added, together with art. 53 of the Programme Act of 26 December 2022, which was already saved. The Act lists the permitted deductions exhaustively ('only'). How the 2022 withholding relates to that list and to the one-fifth limit, and whether the repayments of the PC 124 agreement may be collected from the wage at all, are questions of legal judgment that the saved texts do not answer; no reading is chosen here. The scope of the one-fifth cap is still not checked against case law or FOD WASO guidance.","For Flie: damage to company vehicles or tools may only be charged to a worker within art. 18 of the Employment Contracts Act and this one-fifth limit; Flie should not suggest automatic wage deductions.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: corrected the stale note that the binding decree of the PC 124 agreement of 12 June 2014 was not found; the royal decree of 10 April 2015 (pc124-cao-binding-2015-04-10-working-conditions-123026) is archived and reproduces arts. 6 and 7. Whether a later PC 124 agreement replaced those articles was not verified."]}
```

## lk-35b121b4-28a4-4735-8f67-c25f279fa0ba

- inputSha256: `0a1a894f5eaea28b7d7d6bc041892ffc8df78323fbc9dd561a1cb0a4a022fc24`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (cited), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), labour-act-2026-05-18/p-14ab15153e444c56e1c751bc (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (cited), work-rules-act-1965/p-452a68e64179b767dfbfa286 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5ddb4ada2ad459da8b3afead (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ba13dbf3f90aa4f3e23ad1e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7c01af376eb7e157d3a945 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-7226e24eb8d650abd60e7b1a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-bbca4ea927b4351ad55967ff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-95efa71ecbf6996162f5d611 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-f4ba973c8d0872ff68229ba0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-728b18771bc62a5ca8288666 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35b121b4-28a4-4735-8f67-c25f279fa0ba","kind":"obligation","title":"Work Rules Act art. 6, § 1, 1°: work rules must state the working hours or a framework of normal working time, per shift, with extra entries for variable part-time and flexible schedules and flexitime, and an own framework for alternating weeks (arts. 6/1 and 6/2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Het arbeidsreglement moet vermelden:"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"c) de minimale en maximale dagelijkse arbeidsduur;"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"d) de normale en de maximale wekelijkse arbeidsduur.]8"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd;"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"wordt het eerste lid vervangen als volgt:"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:\n1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;\n2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;\n3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;\n4° de minimale en maximale dagelijkse arbeidsduur;\n5° de minimale en maximale wekelijkse arbeidsduur."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;\nb) de maximale dagelijkse en wekelijkse arbeidsduur;\nc) de gemiddelde dagelijkse arbeidsduur;\nd) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster."},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster."},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-6ba13dbf3f90aa4f3e23ad1e","quote":"De termijn voor de bekendmaking in geval van wijziging van"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-6ba13dbf3f90aa4f3e23ad1e","quote":"uurregeling moet ook in het arbeidsreglement van de onderneming"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-6ba13dbf3f90aa4f3e23ad1e","quote":"termijn voor de bekendmaking ten minste 24 uren vooraf."},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-bbca4ea927b4351ad55967ff","quote":"De werkgever voegt de uurroosters bij zijn arbeidsregle-"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-f4ba973c8d0872ff68229ba0","quote":"de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"The employer, through its work rules.","evidenceIds":["e1"]},"action":{"text":"Except for workers in an alternating-week regime (see exceptions), states either the start and end of the normal working day, the time and length of breaks and the days of regular interruption, or a framework of normal working time: the weekdays on which work can be scheduled, the daily time window, the minimum and maximum daily hours and the normal and maximum weekly hours.","evidenceIds":["e2","e3","e11","e4","e5"]},"conditions":[{"text":"With successive shifts the entries are given for each shift separately, with the time and manner of the shift change.","evidenceIds":["e6"]},{"text":"Where the art. 20bis Labour Act flexible-hours derogation is applied, the rules also state the average weekly working time and hours over the reference period, the period's start and end, and the start, end and breaks of the alternative schedules.","evidenceIds":["e7","e8","e15"]},{"text":"For workers who only come to the premises to fetch materials or bring back work, the opening days and hours of the premises replace the working-day entries.","evidenceIds":["e9"]},{"text":"Where flexitime (glijdend rooster) under art. 20ter of the Labour Act applies, the rules in addition state the start and end of core and flexible time and the length of breaks, the maximum daily and weekly hours, the average daily hours, the start and end of the averaging period, the recovery rules and the specific sanctions, and an annex restates all flexitime rules (art. 6/1, in force 1 February 2017; see lk-88434593-6337-457f-91b4-3de21c9dd3c0).","evidenceIds":["e18","e19","e20","e21","e22","e23"]},{"text":"For part-time workers on a variable schedule the rules state their own daily window, weekdays, minimum and maximum hours and the way and term of notice of the schedules (see lk-429928d6-6cc8-4a85-93ea-a513fdabc641).","evidenceIds":["e24"]},{"text":"PC 124, full-time manual workers (agreement of 22 December 2005, 78810/CO/124, generally binding by the royal decree of 24 September 2006): the rules must also state the term of notice for a change of schedule, which is at least 24 hours except in exceptional situations (art. 7, § 2; see lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d), and an employer that joins the sectoral flexible week or 10-hour regime adds the schedules of that regime to its work rules (art. 47, § 1).","evidenceIds":["e25","e26","e27","e28","e29","e30"]}],"exceptions":[{"text":"Alternating-week regime (art. 20quater of the Labour Act): by derogation from the first paragraph of art. 6, § 1, 1°, the work rules set, for the workers in that regime, the framework of the regime instead of the entries in the action: the average weekly hours to be met within the cycle, the weekdays and the daily window in which work can be scheduled, and the minimum and maximum daily and weekly hours (art. 6/2, in force 20 November 2022; see lk-96e357b5-c507-470e-91e5-39b6c8f49c80).","evidenceIds":["e16","e17"]}],"timing":[{"text":"The first paragraph of 1° (marked [8), which offers the 'framework of normal working time' as an alternative to fixed start and end times, was replaced by art. 2 of the Act of 18 May 2026 on miscellaneous labour provisions (saved as labour-act-2026-05-18), in force 1 June 2026 under art. 27 of that Act, which states no transitional rule for it. The Act replaces only that first paragraph, so the later paragraphs of 1° keep their order. It does not reproduce the earlier wording, which is not in the archive.","evidenceIds":["e10","e12","e13","e14"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-48a6757a7bf9ea857c74271e, p-7d86ce5d023ec0adfa04ea80; p-48a6757a7bf9ea857c74271e (end of art. 6, footnotes) is context.","For Flie: planned schedules and site start times should be compared with the hours or framework the company's own work rules state; Flie cannot read the work rules and must not claim that a schedule complies with them.","The entries for part-time workers on a variable schedule (daily window, weekdays, minimum and maximum hours, notice of schedules) are recorded in detail in lk-429928d6-6cc8-4a85-93ea-a513fdabc641. The substitutions for underground work in mines and quarries and for public services were read and left out.","The existing proposition lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8 cites this passage only for the part-time seven-working-day notice; this proposition covers the general working-time entries.","Which employers must draw up work rules, and the exemptions from that duty (among them posting employers), are recorded in lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e10","e14"],"note":"Art. 6, § 1, 1°, first paragraph, of the Work Rules Act of 8 April 1965, with the framework of normal working time, was replaced by art. 2 of the Act of 18 May 2026, in force 1 June 2026 (art. 27). The other quoted paragraphs (shifts, flexible hours, access to the premises) are older, as are arts. 6/1 (1 February 2017) and 6/2 (20 November 2022). An earlier wording of the first paragraph applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-41d3e82c-e754-44c3-b43d-2d1fee09b066

- inputSha256: `1326a91d4426eb8e56478cf148a4b2ecbfded7c575141d44f6fdd9e3a38bac6a`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), wage-protection-act-1965/p-74540d749d13c9d6b77479ad (context), wage-protection-act-1965/p-cd63b65f0760819b5cfcb918 (cited), wage-protection-act-1965/p-8028c64d5405b5cfab566411 (cited), wage-protection-act-1965/p-76b530951cd02bd6b9601b7e (cited), wage-protection-act-1965/p-108b51f52b5063f881e7e644 (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (context), wage-protection-act-1965/p-39d0d6820583596981ad297f (cited), wage-protection-act-1965/p-22343d68d3e75b7ac8e3811e (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), wage-protection-act-1965/p-ca366a481a38343dde0b8a74 (context), wage-protection-act-1965/p-ee54c8afcd48a3d18e963bd8 (cited), wage-protection-act-1965/p-ca2f965b1623eaa1f68a9a24 (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41d3e82c-e754-44c3-b43d-2d1fee09b066","kind":"definition","title":"Wage Protection Act arts. 1, 1bis and 2: scope (workers, apprentices and persons paid under another's authority) and the meaning of 'wage', with holiday pay and social-security supplements excluded except for the rules on wage assignment (art. 35)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"met werknemers: de leerlingen, alsook de personen, die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet doet geen afbreuk aan gunstiger bijzondere regelingen"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"Deze wet is niet van toepassing op de werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"het loon in geld waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever;"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"de in geld waardeerbare voordelen waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"moeten evenwel niet als loon worden beschouwd :"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"a) als vakantiegeld;"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de vergoedingen verschuldigd tengevolge van een arbeidsongeval of een beroepsziekte;"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de voordelen toegekend voor de verschillende takken van de sociale zekerheid;"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"<W 2020-12-24/08, art. 47, 032; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"noch op de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"(1)<W 2018-07-18/03, art. 31, 030; Inwerkingtreding : 20-02-2018>"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e19","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e20","sourceId":"wage-protection-act-1965","passageId":"p-39d0d6820583596981ad297f","quote":"De bepalingen in hoofdstukken V en VI zijn van toepassing op de prestaties, bedoeld in artikel 2, laatste lid, 1°."},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>."},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-ee54c8afcd48a3d18e963bd8","quote":"HOOFDSTUK VI. - Procedure betreffende de overdracht van het loon."},{"id":"e23","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"[en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"}],"actor":{"text":"Employers and workers, including apprentices and persons who work for pay under another person's authority other than under an employment contract.","evidenceIds":["e3","e4"]},"action":{"text":"The Act's protection applies to the 'wage': cash pay to which the worker is entitled from the employer under the employment, tips or service charges, and benefits valued in money at the employer's expense. For the holiday pay and supplements that are not wage, only the chapter on wage assignment applies (art. 35, see the first exception).","evidenceIds":["e3","e8","e9","e20"]},"exceptions":[{"text":"Not wage for this Act: holiday pay, supplements to work-accident or occupational-disease compensation and supplements to social-security benefits paid directly or indirectly by the employer, and shares or profit premiums under the Act of 22 May 2001 (subject to a royal-decree exception for social-security supplements). Art. 35 nevertheless makes chapter VI (arts. 27 to 34bis, the procedure for the assignment of wages) apply to this holiday pay and these supplements, so an employer that receives an assignment follows the same rules for them, including the worker's right to oppose and the ban on withholding after opposition (lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3); chapter V, which art. 35 also names, has been repealed. The limits of the Judicial Code on assignment and seizure also cover statutory holiday pay (art. 1409, § 1; lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4).","evidenceIds":["e10","e11","e12","e13","e20","e21","e22","e23"]},{"text":"Art. 1bis: the Act does not apply to workers engaged under a PWA employment contract.","evidenceIds":["e6"]},{"text":"Exclusions of art. 1bis that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services within chapters 1 and 2 of title 2 of the Act of 18 July 2018 where the conditions of its article 26 are met, and for persons providing services for the allowance under article 90, first paragraph, 1°bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for association work under the Act of 24 December 2020, where the conditions of its article 42 are met, has no practical effect for work after 31 December 2021, when that Act ceased to have effect (its art. 72).","evidenceIds":["e16","e17","e18","e7","e14","e19"]},{"text":"More favourable special rules for categories of workers under other laws remain unaffected.","evidenceIds":["e5"]}],"timing":[{"text":"Act of 12 April 1965, in force 1 August 1965 per the Justel header.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-3bcb2e46fb15c55c31980f3d, p-76b530951cd02bd6b9601b7e, p-8028c64d5405b5cfab566411, p-cd63b65f0760819b5cfcb918.","The royal decrees extending or narrowing 'wage' (art. 2, second and fourth paragraphs) were not read.","For Flie: PC 124 temporary-unemployment supplements paid by the employer may be social-security supplements outside 'wage' for this Act; this was not analysed. If they are, art. 35 still applies chapter VI to them.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 18 July 2018 as a whole, so also its article 31, which inserted the first group of art. 1bis exclusions, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1bis does not mark the annulment.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 35 refers to 'art. 2, last paragraph, 1°'. In the archived consolidation later paragraphs follow the one that lists holiday pay and the supplements, but only that paragraph has a point 1°, so the reference is read as pointing to it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1bis, Art. 1, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8

- inputSha256: `97691d01b6fd46596b401263c8fe5436721a4a5620e2ab2c3c00a71d53d14d4f`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (cited), work-rules-act-1965/p-8ad2e9a4d83318daac06f839 (cited), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (cited), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (context), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), posting-act-2002/p-f249017e6f302403c854b228 (cited), posting-act-2002/p-963fa7e66d09dced1b8bf5f7 (cited), posting-act-2002/p-732bbec2483bbe5e946367b6 (context), posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (context), posting-act-2002/p-1c695a281b5785ca6d174432 (context), posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (cited), posting-act-2002/p-8a32ba4b89e327101300a253 (context), posting-act-2002/p-a16b264f5dc946b5dc2e8a82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8","kind":"obligation","title":"Work Rules Act art. 4: every employer within the Act's scope must draw up work rules; they bind employer and workers but cannot be invoked against a worker who received no copy; temporary exemption for posting employers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b849f16b65bd55ee87954a50","quote":"Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorie"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-8ad2e9a4d83318daac06f839","quote":"<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"uitsluiten van de toepassing van de bepalingen van de wet."},{"id":"e19","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e20","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002"},{"id":"e21","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"is vastgesteld op twaalf maanden."},{"id":"e22","sourceId":"posting-act-2002","passageId":"p-f04b6fa963e2b9ea466e9cbf","quote":"van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht"},{"id":"e23","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen"},{"id":"e24","sourceId":"posting-act-2002","passageId":"p-963fa7e66d09dced1b8bf5f7","quote":"Het huidige artikel is niet van toepassing op de werkgever die een bestuurder tewerkstelt in België in het kader van activiteiten in de sector van het wegvervoer."}],"actor":{"text":"Every employer within the Act, except the exempt posting employers (see exceptions).","evidenceIds":["e1"]},"action":{"text":"Draws up work rules; their provisions bind both the employer and the workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The work rules cannot be invoked against a worker to whom the employer gave no copy; amendments cannot be invoked if the statutory amendment procedure was not followed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Without prejudice to statutory rules, the work rules may be departed from in individual cases; the departure must be recorded in writing.","evidenceIds":["e5"]},{"text":"Context (art. 5): separate work rules may be drawn up for different categories of workers and different departments.","evidenceIds":["e7"]},{"text":"Art. 2: the Act does not apply to persons working in a family business where usually only relatives by blood or marriage or foster children work under the sole authority of the father, the mother or the guardian; persons under a contract for domestic servants; workers hired under a PWA employment contract; defence, federal police and local police staff; seagoing staff of fishing businesses and flying staff in air transport; and doctors, dentists, pharmacists and student trainees preparing for those professions.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]},{"text":"Art. 3: the King may, on a proposal of the competent joint committees and after advice of the National Labour Council (or on the proposal of that Council where there is no competent joint committee), extend the Act to the persons of art. 2, with or without adaptations, or exclude persons to whom it applies. Whether any such royal decree exists was not checked.","evidenceIds":["e17","e18"]},{"text":"Posting employers (art. 8 of the Act of 5 March 2002): an employer whose undertaking actually carries out substantial activities in another country, that posts workers temporarily to Belgium and has made the prior Limosa declaration (art. 139 of the Programme Act (I) of 27 December 2006) or is exempt from it (art. 138, second paragraph), need not draw up the work rules of art. 4 for twelve months (royal decree of 1 April 2007, art. 1; see lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf and lk-68807b89-6824-4d1a-b598-95191d8e276a). An employer established in Belgium cannot use this.","evidenceIds":["e19","e20","e21","e22"]},{"text":"A posting employer of a driver in road-transport activities does not fall under art. 8 of the Act of 5 March 2002 but is exempt from drawing up work rules under art. 7/3 of that Act, which sets no period (see lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22).","evidenceIds":["e23","e24"]}],"timing":[{"text":"The copy and amendment-procedure conditions were inserted by the Act of 6 June 2010 with effect from 1 July 2011.","evidenceIds":["e6"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-8ad2e9a4d83318daac06f839, p-b849f16b65bd55ee87954a50; art. 5 (p-b849f16b65bd55ee87954a50) is context.","The royal decree of 1 April 2007 does not say from when the twelve months of the posting exemption run.","For Flie: the work rules are a document the company keeps outside Flie; Flie should not present itself as the work rules or claim that a worker has received a copy.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2, Art. 3, Art. 4, Art. 5. An earlier wording may have applied before this date. The posting exemptions have their own start dates: art. 8 of the Act of 5 March 2002 from 1 April 2007 and art. 7/3 from 11 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-94396d73-d772-4f24-80c5-d89f938bab5a

- inputSha256: `d2fe993e58018b914d0ce024d5a6778a7adf04c0d4596584238fc5f67adc8e2a`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-39d0d6820583596981ad297f (context), wage-protection-act-1965/p-22343d68d3e75b7ac8e3811e (cited), wage-protection-act-1965/p-31e7c9571f21f9d0ae9f951d (cited), wage-protection-act-1965/p-e34ea3dbf9bf6a18984deb67 (cited), wage-protection-act-1965/p-0825a276545db2d160f51212 (context), wage-protection-act-1965/p-884bfd70ec0612316e6a6395 (cited), wage-protection-act-1965/p-433d4c863fb9dd2bd1537b1d (cited), wage-protection-act-1965/p-477ee77ee1ebe7f5952ea077 (cited), wage-protection-act-1965/p-08cfdeda32c2e168b23f75e1 (cited), wage-protection-act-1965/p-d547d9837a930b09b7cb8436 (cited), joint-liability-construction-royal-decree-2013-08-17/p-434a30c22d22821c1eb07926 (context), joint-liability-construction-royal-decree-2013-08-17/p-120f6559aab1deded16c9559 (cited), joint-liability-construction-royal-decree-2013-08-17/p-d9f7cc291904d3bd1a2dce65 (cited), joint-liability-construction-royal-decree-2013-08-17/p-da27e6aa3bdbf33fe16372f8 (cited), joint-liability-construction-royal-decree-2013-08-17/p-2fc8f4ce92b65fa1747b88b6 (cited), joint-liability-construction-royal-decree-2013-08-17/p-8aa2b635b43ec2060672ff7c (context), joint-liability-construction-royal-decree-2013-08-17/p-00f67f60fe9ea0b1d7dcd3a6 (context), joint-liability-construction-royal-decree-2013-08-17/p-5b4d24ed97a4e2b2c0e96332 (cited), joint-liability-construction-royal-decree-2013-08-17/p-515dc08a8c6c9ccecd28a31a (context), wage-protection-act-1965/p-76657260942f455ee2aa99c3 (context), wage-protection-act-1965/p-71ad8c03c400db214f5238df (cited), wage-protection-act-1965/p-e372d16a9321f75c2874ce2b (cited), wage-protection-act-1965/p-daf4d9b19afc56b01a79c150 (cited), wage-protection-act-1965/p-3c7653b30a5a60bb8d515d90 (cited), wage-protection-act-1965/p-777fb6514578df9cc50e45a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (context), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-eca5808de5888934ed7d9daf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94396d73-d772-4f24-80c5-d89f938bab5a","kind":"obligation","title":"Wage Protection Act arts. 35/1 to 35/3 and 35/5: after an inspection notice of serious late wage payment, principals and contractors become jointly liable for the wages of the subcontractor's workers for up to one year (general regime; other rules for the direct contracting party in construction, for removals work and for illegally staying third-country nationals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"activiteiten : de werken of diensten bepaald door de Koning"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"verschuldigde loon : het loon dat eisbaar is geworden sinds de aanvang van de periode van hoofdelijke aansprakelijkheid"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de be"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"De opdrachtgevers, aannemers en onderaannemers die voor de in artikel 35/1,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"op zwaarwichtige wijze tekortschieten in hun verplichting om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"hoofdelijk aansprakelijk voor de betaling van het loon aan de betrokken werknemers."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"gehouden is om onverwijld over te gaan tot betaling aan de betrokken werknemers"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"wanneer hij hiertoe door middel van een aangetekend schrijven wordt aangemaand"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"Indien de hoofdelijke aansprakelijke bewijst dat de betrokken werknemer geen prestaties heeft geleverd"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"Deze periode vangt aan na het verstrijken van 14 werkdagen na de kennisgeving en kan niet langer zijn dan "},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"laat uitvoeren.]1"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in artikel 35/1 vermelde activiteiten uitsluitend voor priv"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-433d4c863fb9dd2bd1537b1d","quote":"Vanaf de vijfde werkdag na verzending van de aanmaning zijn de in artikel 10 van deze wet bedoelde intresten verschuldigd.]1"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid van de rechtstreekse contractant in geval van activiteiten in de bouwsector bedoeld in artikel 35/6/3 uitsluitend geregeld door deze afdeling."},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"dan heeft de hoofdelijke aansprakelijkheid enkel betrekking op het niet betaalde gedeelte van het verschuldigd loon dat overeenstemt met de prestaties geleverd in het raam van de activiteiten die hij"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"van een percentage van een door de Koning bepaald minimumloon."},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"dan heeft de hoofdelijke aansprakelijkheid slechts betrekking op het met deze prestaties overeenstemmend niet-betaalde gedeelte van het verschuldigd loon."},{"id":"e18","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-120f6559aab1deded16c9559","quote":"zijn de werken of diensten die zijn vermeld in het koninklijk besluit dat de bevoegdheid regelt van het Paritair Comit"},{"id":"e19","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-d9f7cc291904d3bd1a2dce65","quote":"recht heeft op basis van de collectieve arbeidsovereenkomst gesloten in het paritair comit"},{"id":"e20","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-da27e6aa3bdbf33fe16372f8","quote":"jaar voorafgaand aan de kennisgeving bedoeld in artikel 49/1 van het Sociaal Strafwetboek, zonder echter verder te kunnen teruggaan dan de aanvang van de werken"},{"id":"e21","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-2fc8f4ce92b65fa1747b88b6","quote":"Dit besluit treedt in werking op 1 september 2013."},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-433d4c863fb9dd2bd1537b1d","quote":"<Ingevoegd bij W 2016-12-11/03, art. 12, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e24","sourceId":"wage-protection-act-1965","passageId":"p-22343d68d3e75b7ac8e3811e","quote":"<Ingevoegd bij W 2012-03-29/08, art. 67, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e25","sourceId":"wage-protection-act-1965","passageId":"p-31e7c9571f21f9d0ae9f951d","quote":"<Ingevoegd bij W 2012-03-29/08, art. 68, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e26","sourceId":"wage-protection-act-1965","passageId":"p-e34ea3dbf9bf6a18984deb67","quote":"<Ingevoegd bij W 2012-03-29/08, art. 69, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e27","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"<W 2013-02-11/13, art. 19, 023; Inwerkingtreding : 04-03-2013>"},{"id":"e28","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-5b4d24ed97a4e2b2c0e96332","quote":"Inwerkingtreding : 1 september 2013"},{"id":"e29","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld."},{"id":"e30","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e31","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon."},{"id":"e32","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen."},{"id":"e33","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e34","sourceId":"wage-protection-act-1965","passageId":"p-daf4d9b19afc56b01a79c150","quote":"In geval van een keten van onderaannemers zijn de hoofdaannemer en intermediaire aannemer die op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, hoofdelijk aansprakelijk"},{"id":"e35","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, buiten het kader van een onderaanneming, hoofdelijk aansprakelijk"},{"id":"e36","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"De opdrachtgever die op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e37","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"Paragraaf 1 is niet van toepassing op de opdrachtgever - natuurlijke persoon die activiteiten uitsluitend voor"},{"id":"e38","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"rechtstreekse contractant : de opdrachtgever, de aannemer en de intermediaire aannemer, hoofdelijk aansprakelijk binnen de beperkingen en voorwaarden vastgesteld door deze afdeling;"},{"id":"e39","sourceId":"wage-protection-act-1965","passageId":"p-c52db8eeea98f7f32638b2e6","quote":"In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling."},{"id":"e40","sourceId":"wage-protection-act-1965","passageId":"p-c52db8eeea98f7f32638b2e6","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e41","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"De opdrachtgever die voor activiteiten in de bouwsector een beroep doet op een aannemer is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer"},{"id":"e42","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"die voor activiteiten in de bouwsector een beroep doen op een onderaannemer zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze onderaannemer"}],"actor":{"text":"Principals, contractors and subcontractors that use contractors for activities designated by the King.","evidenceIds":["e1","e4"]},"action":{"text":"Under this general regime (section 1, subject to the exceptions below), become jointly and severally liable for paying the wages of the workers of a contractor or later subcontractor, after the inspection notifies them in writing that this contractor seriously fails to pay wages on time; they must pay without delay when summoned by registered letter by a worker or the inspection.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"The wage owed is the wage payable since the liability period started, excluding termination indemnities. When a worker summons the liable party, liability covers the unpaid part of that wage, unless the liable party proves that the worker's time on its activities was limited to a definite number of hours (then only the corresponding part) or that the worker did not work on its activities at all (then no liability for that worker).","evidenceIds":["e2","e3","e17","e9"]},{"text":"Context (art. 35/6): from the fifth working day after the summons, statutory interest runs.","evidenceIds":["e13"]},{"text":"When the inspection summons the liable party, liability covers only the unpaid wage that corresponds to work done within the activities the liable party has carried out; where that work cannot be established, it covers, for each worker on the list sent with the summons, a percentage of a minimum wage set by the King, equal to the share of those activities in the employer's turnover over a reference period set by the King.","evidenceIds":["e15","e16"]},{"text":"For construction, the royal decree of 17 August 2013 (saved as joint-liability-construction-royal-decree-2013-08-17) designates as activities under art. 35/1, § 1, 1° the works or services listed in the royal decree that sets the competence of the Joint Committee for Construction (PC 124). For art. 35/3, § 3, second paragraph it sets the minimum wage as the wage the worker is entitled to under the collective agreement of his joint committee or subcommittee, and the reference period as one year before the notice of art. 49/1 of the Social Criminal Code, not going back beyond the start of the works the liable party had carried out, directly or through intermediate contractors or subcontractors.","evidenceIds":["e18","e19","e20"]}],"exceptions":[{"text":"Not applicable to a natural-person principal who has the activities carried out solely for private purposes.","evidenceIds":["e11","e12"]},{"text":"Construction: the liability of the direct contracting party (the principal, the contractor and the intermediate contractor, each in relation to the party it engages itself) is governed exclusively by section 1/1 (arts. 35/6/1 to 35/6/5) instead. That liability does not wait for an inspection notice; see lk-11c370e7-2006-40c7-83fa-e2c76c81b333.","evidenceIds":["e14","e38","e41","e42"]},{"text":"Where an illegally staying third-country national is employed in Belgium, joint liability is governed by section 2 (arts. 35/7 to 35/13), in derogation from this section (art. 35/8, in this wording since 1 July 2025; lk-e22b8b97-01bc-4805-9ee9-706540ab60cd). The notice of serious late payment, the 14 working days and the one-year limit of this section do not apply there. The contractor (outside a chain of subcontractors) or the intermediate contractor (within one) is liable for the wage that its direct subcontractor still owes, unless it holds a written declaration in which that subcontractor confirms that it does not and will not employ such nationals; despite the declaration it is liable from the moment it knows of such employment (art. 35/9; lk-91b199da-ebed-444f-9305-4f28f8c344ed). The main and intermediate contractors who know that an indirect subcontractor employs such nationals are liable from that moment (art. 35/10; lk-eee8de63-8b81-4e96-b771-ed0637bd804f), and so is the principal who knows it of its contractor or a later subcontractor, except a natural person who has the activities carried out solely for private purposes (art. 35/11; lk-58d808ed-ff63-462d-a0fd-f22b479706be).","evidenceIds":["e29","e30","e31","e32","e33","e34","e35","e36","e37"]},{"text":"Removals work: since 1 July 2025 section 1/2 (arts. 35/6/6 to 35/6/13) governs joint liability exclusively instead of this section (art. 35/6/7; lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef).","evidenceIds":["e39","e40"]}],"timing":[{"text":"The liability period, set in the inspection's notice, starts 14 working days after the notice and lasts at most one year.","evidenceIds":["e10"]},{"text":"The royal decree of 17 August 2013 for construction is in force from 1 September 2013.","evidenceIds":["e21"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-08cfdeda32c2e168b23f75e1, p-22343d68d3e75b7ac8e3811e, p-31e7c9571f21f9d0ae9f951d, p-433d4c863fb9dd2bd1537b1d, p-884bfd70ec0612316e6a6395, p-e34ea3dbf9bf6a18984deb67; p-433d4c863fb9dd2bd1537b1d is context.","The construction decree of 17 August 2013 was read in the follow-up of 9 December 2026; the extraction garbles the word before 'jaar' in its art. 3, which the saved file gives as 'één'. Justel lists further decrees of the same date for other sectors (guarding, electricity, upholstery and woodworking, metal, agriculture, cleaning); they are not archived and were not read. Art. 35/6 (p-433d4c863fb9dd2bd1537b1d) is context.","Related: lk-10096441-f577-4486-884b-4d409f9979d0 (subcontracting-chain scope from the Act of 15 May 2024).","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The provisions were inserted by the Act of 29 March 2012 with effect from 16 April 2012 (Justel footnotes). Later amendments of the 2013 decree were not checked; the saved Justel page shows none."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 35/6, Art. 35/6/2, Art. 35/1, Art. 35/2, Art. 35/3, Art. 35/5, Art. 1, Art. 2, Art. 3, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac0a9482-11ca-4091-ab88-76af187ee4b3

- inputSha256: `22fdb9b6250959bdcbdc3a84bd2a18bd57d127e39c4a03029e4da5e73827d8ef`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-d23edd388901c431da9d016f (context), wage-protection-act-1965/p-75a485429338605511a09961 (cited), wage-protection-act-1965/p-6a410b15810918ced20ab331 (cited), wage-protection-act-1965/p-2b225a83c3dc96caba21ac85 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac0a9482-11ca-4091-ab88-76af187ee4b3","kind":"deadline","title":"Wage Protection Act art. 9bis: pay for hours above 40 a week that give catch-up rest is paid with the pay period in which recovery rest is granted, or after six months, or at contract end; overtime premiums follow art. 9; own payment moments for PC 124 hours under royal decree no. 213 (art. 7) and for hours without catch-up rest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"Bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 moet het gewone loon voor elk uur dat verricht werd boven de grens van 40 uren of boven een lagere grens"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"betaald worden op hetzelfde ogenblik en vastgesteld worden op dezelfde manier als het loon dat verschuldigd is voor de betaalperiode gedurende dewelke de inhaalrust is toegekend geworden."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"wordt het loon dat verschuldigd blijft betaald op het einde van de in dat lid bepaalde termijn van zes maanden"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"moet het loon overeenkomstig artikel 11 worden betaald en moet het op dezelfde manier worden vastgesteld als het loon dat verschuldigd is of zou verschuldigd geweest zijn op het ogenblik van het einde van de arbeidsovereenkomst."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"In geval overwerk wordt verricht dat recht geeft op overloon overeenkomstig artikel 29 van dezelfde wet, moet het overloon betaald worden volgens de bepalingen van artikel 9 van deze wet."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-6a410b15810918ced20ab331","quote":"heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst."},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.\nBij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend."},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 met 180 uren]1 per kalenderjaar"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet."}],"actor":{"text":"The employer applying art. 26bis of the Labour Act (averaging of working time).","evidenceIds":["e1"]},"action":{"text":"Pays the normal wage for each hour above 40 (or a lower CAO limit) at the same time and calculated the same way as the wage for the pay period in which the recovery rest is granted, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Overtime premiums (art. 29 Labour Act) are paid on the normal art. 9 pay dates, unless a collective agreement allows the premium to be converted into extra catch-up rest and it is so converted (art. 29, § 4; see lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3).","evidenceIds":["e5","e15"]},{"text":"Context (art. 9ter): under art. 20bis flexible hours the worker receives each pay period the normal wage for the CAO average weekly hours.","evidenceIds":["e6"]}],"exceptions":[{"text":"If recovery rest is not granted under art. 26bis § 3, fourth paragraph, the remaining wage is paid at the end of that six-month term.","evidenceIds":["e3"]},{"text":"If recovery rest cannot be taken before the end of notice or of the contract, the wage is paid under art. 11 at the end-of-contract rate.","evidenceIds":["e4"]},{"text":"Employers under the Joint Committee for Construction and their manual workers: hours worked above the limits under art. 7 of royal decree no. 213 of 26 September 1983 (up to 180 a calendar year) follow that article, not the periods of this record. Under § 1 the worker chooses before the end of the pay period between catch-up rest, granted within twelve months, and a 20% supplement; without a choice catch-up rest is granted. With catch-up rest the hours are paid when the rest is granted. With the supplement there is no catch-up rest and the derogation from art. 9 does not apply, so the hours and the supplement are paid on the normal art. 9 pay dates. For Saturday hours (§ 2) the 50% supplement is always due; if the worker chooses catch-up rest, the supplement is paid when the work is done and the normal wage when the rest is taken; otherwise both follow the normal pay dates. See lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270 and lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03.","evidenceIds":["e7","e8","e9","e10","e11","e12"]},{"text":"Hours that give no catch-up rest under art. 26bis of the Labour Act are not postponed: voluntary overtime (art. 25bis), work under art. 26, § 1, 1° and 2° (accidents and urgent work on machines or equipment), and the hours that the worker asks in time not to recover (art. 26bis, § 2bis: 91 a year, more by procedure; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444). Art. 9bis, § 1 ties the later payment to the granting of catch-up rest, so the wage for these hours is paid on the normal art. 9 pay dates.","evidenceIds":["e2","e13","e14"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-6a410b15810918ced20ab331, p-75a485429338605511a09961; p-6a410b15810918ced20ab331 is context.","Art. 9ter (p-6a410b15810918ced20ab331) is context. Art. 26bis of the Labour Act is in the saved Labour Act and recorded in lk-cac3c222-329a-44f3-9796-ba332ae18595 (§ 1), lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 (§§ 1bis and 2bis) and lk-6540f0df-2a16-4299-956e-722ddb0b395c (§§ 2-3); Under the sectoral flexible week and 10-hour regimes of the PC 124 agreement of 22 December 2005 (78810/CO/124) the extra hours are paid when the full rest days are granted (art. 49; see lk-f7267aaa-4d51-433a-84a9-945468ee851d) and at the latest on the first pay day after the contract ends (art. 50; see lk-e9907407-788a-417b-97f1-497f36eb6fc8).","Royal decree no. 213, art. 7, does not say when its hours are paid if the contract ends before the catch-up rest is granted. That hours without catch-up rest follow art. 9 is read from the wording of art. 9bis, § 1 and of art. 7; no text says it expressly.","For Flie: hours above the weekly limit recorded in Flie feed recovery-rest balances and the payroll export; Flie computes no pay.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde

- inputSha256: `57853ef73026bb59a78a9500e516a897ca4ff785619e0f99d3fe6f6dcae4e796`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (context), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-061adcc0428125625676735f (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-4c6755daf3ddabd1c4e30fa6 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-06a7ed563dfa6e815a3e71f2 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-bbca4ea927b4351ad55967ff (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-95efa71ecbf6996162f5d611 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5ddb4ada2ad459da8b3afead (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ba13dbf3f90aa4f3e23ad1e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7c01af376eb7e157d3a945 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b0665986d6383a1879dfd4a3 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-badb52f22fad658b3165838c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-f4ba973c8d0872ff68229ba0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-728b18771bc62a5ca8288666 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde","kind":"obligation","title":"Employer posts a dated and signed notice at least seven days before replacing the normal schedule by an alternative work-rules schedule under art. 20bis of the Labour Act, and keeps it until six months after the averaging period (Work Rules Act art. 14bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e29","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e30","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e31","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e33","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e34","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-4c6755daf3ddabd1c4e30fa6","quote":"alternatief voor de regeling die door artikel 20bis van de arbeidswet van"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-95efa71ecbf6996162f5d611","quote":"§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-95efa71ecbf6996162f5d611","quote":"gebouwen van de onderneming of op de bouwplaatsen, ingelicht over"},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-6ba13dbf3f90aa4f3e23ad1e","quote":"termijn voor de bekendmaking ten minste 24 uren vooraf."},{"id":"e44","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-badb52f22fad658b3165838c","quote":"de toepassing van de algemene regeling van de flexibele arbeidsweek,"},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-f4ba973c8d0872ff68229ba0","quote":"de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"Employer that, applying art. 20bis of the Labour Act of 16 March 1971 (flexible schedules), wants to replace the normal work schedule by one of the alternative schedules included in its work rules.","evidenceIds":["e1"]},"action":{"text":"Informs the workers concerned of the replacement by a notice posted in the premises of the establishment.","evidenceIds":["e2"]},"conditions":[{"text":"The notice is dated and signed and states the date from which the chosen schedule applies and the period during which it applies.","evidenceIds":["e4"]},{"text":"The notice is posted at the same place as the notice stating where the work rules can be consulted (art. 15).","evidenceIds":["e6"]},{"text":"The alternative schedules must already be in the work rules: where art. 20bis of the Labour Act is applied, the work rules state the average weekly working time and the hours to be worked over the reference period, the start and end of the averaging period, and the start, end and rest breaks of each alternative schedule (art. 6 of the Work Rules Act).","evidenceIds":["e11","e10","e12"]},{"text":"Art. 20bis of the Labour Act lets the work rules or a collective agreement exceed the limits of art. 19, with at most two hours above or below the daily schedule and five hours above or below the weekly schedule, and never more than nine hours a day or forty-five hours a week (for young workers at most eight and forty, see exceptions).","evidenceIds":["e7","e8","e9","e13","e14","e37"]}],"exceptions":[{"text":"The notice duty presupposes that art. 20bis of the Labour Act can be applied. Chapter III of that Act, sections 1, 2 and 4 to 7 (art. 20bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III of the Labour Act also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e15","e23","e24"]},{"text":"The King may make the provisions named in art. 3 of the Labour Act apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e25","e26","e27"]},{"text":"The Work Rules Act itself (art. 2) does not apply to, among others, defence and police staff, domestic-service contracts, family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, mother or guardian, sea-fishing and air-transport crews, doctors, dentists, pharmacists and their trainee students, and PWA (local employment agency) workers.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). Art. 20bis lets only the limits of art. 19 be exceeded, so an alternative schedule above eight hours a day or forty hours a week cannot be applied to them, even with the notice.","evidenceIds":["e35","e36","e37","e38","e39","e7"]},{"text":"PC 124, full-time manual workers (agreement of 22 December 2005, 78810/CO/124, generally binding by the royal decree of 24 September 2006): the sectoral flexible week is an alternative to art. 20bis (art. 14), with its own limits and its own notice, and the 10-hour regime of arts. 29 to 35 has the same notice rule. Workers are informed of the schedule beforehand by posting in the premises or on the building sites (art. 47, § 2), and the agreement asks at least 24 hours' notice of a schedule change except in exceptional situations (art. 7, § 2; see lk-b18f1288-1abf-4994-9411-b8616a268719 and lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d). An employer that applies art. 20bis itself, which art. 12 leaves open, keeps to the seven days of art. 14bis.","evidenceIds":["e40","e41","e42","e43","e44","e45","e46"]}],"timing":[{"text":"At least seven days before the replacement.","evidenceIds":["e2"]},{"text":"The notice stays posted for as long as the alternative schedule applies.","evidenceIds":["e3"]},{"text":"The notice is kept until six months after the end of the period over which the average weekly working time must be respected.","evidenceIds":["e5"]}],"quantities":[{"text":"Seven days of notice; retention of six months after the averaging period ends.","evidenceIds":["e2","e5"]},{"text":"Art. 20bis of the Labour Act: at most nine hours a day and forty-five hours a week; for young workers at most eight hours a day and forty hours a week (art. 31).","evidenceIds":["e8","e9","e37"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-83fbcc521b5b16f817cf2bb6). Art. 15 (p-7fd53ed5abc9ae7491e10405, same package) is cited for the place of posting.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: art. 20bis, § 1 of the Labour Act (labour-act-1971) and the part of art. 6 of the Work Rules Act on alternative schedules were read and are now in the claims. Art. 14, 1° (p-14934ed1853f7af5150a274c, outside the package) separately allows a 24-hour posted notice for a temporary change of start and end times following a derogation from the general working-time rules; that regime is covered by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb. Part-time workers on a variable schedule have their own notice of, as a rule, seven working days (lk-429928d6-6cc8-4a85-93ea-a513fdabc641).","The text requires a notice posted in the premises of the establishment; whether a notice shown in an app or sent electronically, or one posted only at the head office and not on the construction site, satisfies this was not established.","For Flie: a planner who switches a team to an alternative schedule could be reminded of the seven-day notice and the retention period; Flie cannot claim that an in-app message replaces the posted notice.","No royal decree under arts. 3, 3bis, 3quater or 4 of the Labour Act or art. 3 of the Work Rules Act, which can extend or narrow these exclusions, was checked. Whether a royal decree sets a higher limit for young workers under art. 31 was not checked either.","That the seven days of art. 14bis are not shortened by the 24 hours of the PC 124 agreement is read from art. 14bis, which allows no shorter term by agreement; the agreement does not say how the two relate.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wage-protection-act-1965 p-6ed197da2adc8ccb9e20bcd7 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 26. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
HOOFDSTUK VI. - Procedure betreffende de overdracht van het loon.
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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

### wage-protection-act-1965 p-9dd0517f45301911b01584a9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### wage-protection-act-1965 p-a4f71a00949df3e8773d7344 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### wage-protection-act-1965 p-3bcb2e46fb15c55c31980f3d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### wage-protection-act-1965 p-fc55ceb9bf0a226d98a5a442 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt over
[... 4508 characters after]
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### wellbeing-at-work-code-2017 p-c802d3517209b09f3bb7fae9 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-7.De werkgever licht de jongeren op het werk in over mogelijke risico's en over alle maatregelen ter bescherming van [1 hun welzijn]1.
Vooraleer de jongeren op het werk te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling ervan en na advies van het Comit� de nodige maatregelen inzake onthaal en begeleiding van deze jongeren, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om er voor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK III. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-99eee061294d1ca3cbfbc025 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-8.Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :
1� welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;
2� waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen, stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;
3� welke blootstelling aan ioniserende straling meebrengen;
4� welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;
5� welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen.
Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :
1� arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia [1 bedoeld in punt A van de bijlage X.3-1]1;
2� [1 ...]1
3� de proc�d�s en werkzaamheden bedoeld in punt B van de bijlage X.3-1;
4� de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1.
----------
(1)<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-fa4e8f1464556d357cdbae32 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-9.
<Opgeheven bij KB 2019-05-22/18, art. 2, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK IV. - Afwijkingen
```

### wellbeing-at-work-code-2017 p-756750023d19028d94712db4 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-10. � 1. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, a), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 16 jaar oud;
2� de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-4, vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi�rarchische lijn, aangewezen door deze werkgever, of door de werkgever zelf, worden gecontroleerd;
4� de werkgever ziet er op toe dat de activiteiten en de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer.
� 2. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, b), c) en d), indien de volgende voorwaarden worden vervuld :
1� de activiteiten of de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid zijn onontbeerlijk voor hun beroepsopleiding;
2� de werkgever treft de maatregelen bedoeld in � 1, 3� en 4�.
HOOFDSTUK IV/1. [1 - Bijzondere bepalingen van toepassing op de personen bedoeld in artikel X.3-2, 1�, e)]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 3, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-62176f84d4d93e814357c1a1 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11.[1 Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, e), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 18 jaar oud;
2� deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
4� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.]1
----------
(1)<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-016aa41f3613553dd0a09e31 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11/1. [1 � 1. De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, 1�, e).
� 2. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :
1� de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;
2� de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van deze toestellen voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 3. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :
1� het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;
2� de bedieningsorganen van het toestel zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van dit toestel voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 4. Voor de toepassing van dit artikel wordt verstaan onder :
1� platformtruck: een transportwerktuig waarbij de last op een vast platform of op een andere niet-hefbare inrichting wordt vervoerd;
2� transpallet : een pallettruck, d.w.z. een toestel dat de last op een hoogte heft die juist voldoende is om deze last vrij te kunnen vervoeren en die uitgerust is met een gesteunde vork voor het vervoer van palletten.]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK V. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-f83c51610148bbdf1f32407a (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-1. Deze titel is van toepassing op de in artikel I.1-2 bedoelde personen, voor zover het de jongeren op het werk betreft.
```

### wellbeing-at-work-code-2017 p-71df9f8316b0b7b1d33e37b7 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-2. Voor de toepassing van deze titel wordt verstaan onder :
1� jongere op het werk :
a) elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;
b) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;
c) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;
d) een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
e) een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2� opleidingstraject : elk traject dat bestaat uit een theoretische en/of algemene vorming in een opleidingsinstelling en die aangevuld wordt met een praktische opleiding bij een werkgever.
HOOFDSTUK II. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-876db8aa10d23150e6182680 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-3. � 1. Onverminderd de bepalingen van artikel I.2-6, moet de werkgever een analyse uitvoeren van de risico's waaraan jongeren bij hun arbeid blootgesteld zijn, met het oog op het beoordelen van alle risico's voor de veiligheid, de lichamelijke en geestelijke gezondheid of de ontwikkeling, ten gevolge van een gebrek aan ervaring, doordat zij zich van het gevaar niet bewust zijn of doordat hun ontwikkeling nog niet is voltooid.
De analyse vindt plaats voordat de jongeren met hun arbeid beginnen; zij moet ten minste eens per jaar worden hernieuwd of gewijzigd, alsook bij elke belangrijke wijziging van de werkpost.
� 2. Die analyse moet het mogelijk maken in elk geval de agentia te herkennen waaraan de jongeren op het werk kunnen worden blootgesteld, de proc�d�s en werkzaamheden waarbij ze kunnen worden betrokken en de plaatsen waar ze aanwezig kunnen zijn, bedoeld in de bijlage X.3-1.
Om elke activiteit te identificeren die een specifiek risico kan inhouden, moet de werkgever daartoe de volgende punten vaststellen, nader bepalen en evalueren :
a) uitrusting en inrichting van de arbeidsplaats en de werkpost;
b) aard, intensiteit en duur van de blootstelling aan chemische, fysische en biologische agentia;
c) ordening, keuze en gebruik van agentia en arbeidsmiddelen, met name van machines, apparatuur en toestellen, en de bediening daarvan;
d) organisatie van de arbeid, dat wil zeggen regeling van arbeidsmethoden en arbeidsproc�d�s, en de wisselwerking daartussen;
e) niveau van opleiding en voorlichting van de jongeren op het werk.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-2. Voor de toepassing van deze titel wordt verstaan onder :
1� stagiair : elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring;
2� werkgever : de werkgever die de stagiair tewerkstelt;
3� onderwijsinstelling : elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2, � 1, tweede lid, 1�, b) van de wet;
4� passend gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 1;
5� specifiek gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 2;
6� type van gezondheidstoezicht : het passend gezondheidstoezicht of het specifiek gezondheidstoezicht.
HOOFDSTUK II. - Verplichtingen van de werkgever inzake risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-edfe05816aedea4d060a41fa (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-4. De werkgever stelt de onderwijsinstelling in kennis van de resultaten van de risicoanalyse bedoeld in artikel X.4-3.
Die resultaten vermelden inzonderheid, al naargelang het geval :
1� ofwel dat elk type van gezondheidstoezicht overbodig is, in toepassing van artikel I.4-3, � 2;
2� ofwel dat het passend gezondheidstoezicht van toepassing is;
3� ofwel dat het specifiek gezondheidstoezicht van toepassing is;
4� in voorkomend geval, de aard van de verplichte inentingen;
5� de noodzaak onmiddellijk preventiemaatregelen te treffen die verband houden met de moederschapsbescherming.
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

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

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

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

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

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1ea2a507e3b9dcb48af084cb (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering
de l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 24 octobre 2008. Gegeven te Brussel, 24 oktober 2008.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 avril 2008 Collectieve arbeidsovereenkomst van 10 april 2008
Payement du salaire affèrent aux jours fériés du 1er janvier et de Noël Betaling van loon voor de feestdagen van 1 januari en Kerstmis
(Convention enregistrée le 22 avril 2008 (Overeenkomst geregistreerd op 22 april 2008
sous le numéro 87941/CO/124) onder het nummer 87941/CO/124)
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-b060974586b762e32d80d022 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op
aux employeurs et aux ouvriers des entreprises ressortissant à la de werkgevers en de arbeiders van de ondernemingen die onder de
Commission paritaire de la construction. bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
L’on entend par ″ouvriers″ : les ouvriers et les ouvrières. Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-83181012a7fff3f224768663 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 2. Pour le paiement du salaire afférent aux jours fériés du Art. 2. Voor de betaling van het loon van de feestdagen van
1er janvier et de Noël, les périodes de quatorze et de trente jours, fixées 1 januari en Kerstmis worden de periodes van veertien en dertig dagen,
par l’article 14, alinéa 1er, 1° et 2°, de l’arrêté royal du 18 avril 1974 bepaald in artikel 14, 1e lid, 1° en 2°, van het koninklijk besluit van
déterminant les modalités générales d’exécution de la loi du 4 jan- 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de
vier 1974 relative aux jours fériés, sont portées à soixante jours. wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen
gebracht.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1fe24f168e6365ff68bd7a4c (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 3. La présente convention collective de travail entre en vigueur Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er mai 2008 et est donc applicable pour la première fois au paiement 1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van
du salaire afférent au jour férié de Noël 2008. Elle remplace la Kerstmis 2008. Zij vervangt de collectieve arbeidsovereenkomst van
convention collective de travail du 30 juin 1980 relative au paiement 30 juni 1980 betreffende de betaling van het loon voor de feestdagen
du salaire afférent aux jours fériés du 1er janvier et de Noël. van 1 januari en Kerstmis.
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze
peut, en tout temps, être mise en concordance avec les dispositions te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par l’une des parties, moyennant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois, signifié par lettre recommandée au président de la van een opzeggingstermijn van zes maanden. De opzegging wordt
Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 24 octobre 2008. Gezien om te worden gevoegd bij het koninklijk besluit van
24 oktober 2008.
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-50c6858ad1242728934af20a (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition de la Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-59fc50737c7e2bce64c8bf48 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 avril 2008, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 10 april 2008,
paritaire de la construction, concernant le payement du salaire afférent gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
aux jours fériés du 1er janvier et de Noël. betaling van loon voor de feestdagen van 1 januari en Kerstmis.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-8a5e4cfb121c67da9d3099f1 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
F. 2009 — 282 [C − 2008/13486] N. 2009 — 282 [C − 2008/13486]
24 OCTOBRE 2008. — Arrêté royal rendant obligatoire la convention 24 OKTOBER 2008. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 10 avril 2008, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, concernant le payement 10 april 2008, gesloten in het Paritair Comité voor het bouwbedrijf,
du salaire afférent aux jours fériés du 1er janvier et de Noël (1) betreffende de betaling van loon voor de feestdagen van 1 januari en
Kerstmis (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 23.Op het loon van de werknemer mogen alleen in mindering worden gebracht:
1° de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;
2° de krachtens het werkplaatsreglement opgelegde geldboeten;
(3° de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en van artikel 24 van de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen en van artikel 5 van de wet van 10 februari 2003 betreffende de aansprakelijkheid van en voor personeelsleden in dienst van openbare rechtspersonen.) <W 2003-02-10/34, art. 7, 012; Inwerkingtreding : 09-03-2003>
4° de voorschotten in geld verstrekt door de werkgever;
5° de gestelde borg voor het nakomen der verplichtingen van de werknemer;
[1 6° het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster als bedoeld in artikel 20ter van de arbeidswet van 16 maart 1971, die de uren die hij minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur, niet tijdig heeft ingehaald op het einde van de referteperiode of wanneer de arbeidsovereenkomst een einde neemt.]1
[2 Op voorstel van het bevoegde paritair comité kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon. In dat geval en overeenkomstig het voorstel van het bevoegde paritair comité, bepaalt Hij de wijze waarop de waarde van het betrokken voordeel en van de bijdrage wordt geraamd.
Worden van de toepassing van het voorgaande lid uitgesloten, de seizoenarbeiders die onderdaan zijn van een derde land, in de zin van artikel 3, b), van de richtlijn 2014/36/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, en die huur betalen voor huisvesting door of via de werkgever geregeld in de zin van artikel 20, lid 2, a), van diezelfde richtlijn.]2
Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of vóór de afrekening van de in het eerste lid, 3°, bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft beëindigd.
----------
(1)<W 2017-03-05/03, art. 73, 028; Inwerkingtreding : 01-02-2017>
(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>
(3)<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### programme-act-2022-12-26 p-2751d491bbf7b924a6bd4afb (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 52. Artikel 49 treedt in werking op de datum die de Koning bepaalt.
De artikelen 50 en 51 treden in werking op 1 januari 2023.
HOOFDSTUK 3. - Onrechtmatig betaalde uitkeringen in geval van tijdelijke werkloosheid
```

### programme-act-2022-12-26 p-d259e16e615a1422b00fd75e (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 53. Indien de werkgever zich steunt op artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om zijn werknemer geen arbeid te verschaffen terwijl er, al naar gelang het geval, geen sprake is van overmacht, technische stoornis, slecht weer of gebrek aan werk wegens economische oorzaken, is de werkgever ertoe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke er geen sprake is van een schorsing van de uitvoering van de arbeidsovereenkomst op grond van een van voormelde artikelen.
De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon.
```

### programme-act-2022-12-26 p-4f0bd50622b2b476eb55b328 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 54. De Rijksdienst voor Arbeidsvoorziening kan de aan de werknemer onrechtmatig betaalde brutosommen terugvorderen bij zijn werkgever indien de werkgever zijn werknemer in tijdelijke werkloosheid heeft geplaatst terwijl er geen sprake was van tijdelijke werkloosheid in de zin van artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### rva-infosheet-e21-construction-economic-causes p-4dbb4eea20586f59023f1f6a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Hebben de arbeiders recht op uitkeringen tijdelijke werkloosheid?
Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden. Dat betekent dat de ze, afhankelijk van hun leeftijd, tijdens een bepaalde periode (referteperiode) die de uitkeringsaanvraag onmiddellijk voorafgaat, niet een bepaald aantal arbeidsdagen in loondienst (wachttijd) moeten bewijzen.
Voor meer info, zie het infoblad werknemers T32 “Heeft u recht op uitkeringen tijdelijke werkloosheid?”
De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...).
```

### rva-infosheet-e21-construction-economic-causes p-15646291b41d4a0fc3a6de8c (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### rva-infosheet-e21-construction-economic-causes p-59f30736457c4763b6ec06b2 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### pc124-cao-2014-06-12-board-lodging p-57d30f23caee3e38c50c9fd8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
ste 2 maanden van het kwartaal voorgaand aan précède le trimestre au cours duquel l'adaptation
het kwartaal waarin de aanpassing gebeurt; a lieu;
- het aanvangsindexcijfer: 100,355. - l'indice de départ: 100,355.
Het bedrag van die vergoedingen wordt evenwel Toutefois, le montant de ces indemnités n'est modifié
slechts aangepast wanneer de koppeling aan het in- que lorsque l'incidence de la liaison à l'indice impli-
dexcijfer volgende weerslag heeft: que les changements suivants:
Diverse arbeidsvoorwaarden — CAO — 12/06/2014 — CCT — Conditions de travail diverses — 3
£':27 .1«0«..««ele«.
11, .4> . .eeAwdeeeeedmeeewe:f Amy- A
a) verhoging of verlaging met € 0,02 voor de huis- a) une augmentation ou diminution de € 0,02 pour
vestingsvergoeding; l'indemnité de logement;
b) verhoging of verlaging met € 0,05 voor de kostver- b) une augmentation ou diminution de € 0,05 pour
goeding. l'indemnité de nourriture.
Hoofdstuk 5 - Kosten verbonden aan Chapitre 5 - Frais liés à la sélection médicale
medische schifting en tachograaf et au tachygraphe
```

### pc124-cao-2014-06-12-board-lodging p-9bbe38192263c541a949bcf6 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Artikel 6. De kosten die verbonden zijn aan de ge- Article 6. Les frais liés à la sélection et à la surveil-
neeskundige schifting en het geneeskundig toezicht lance médicale des conducteurs de véhicules à mo-
op de bestuurders van motorvoertuigen, ingesteld teur, tel qu'instauré par l'AR du 23 mars 1998 (MB du
door het KB van 23 maart 1998 (BS 30 april 1998), 30 avril 1998), sont pris en charge par l'employeur.
worden gedragen door de werkgever. De administra- Le coût administratif est remboursé par le travailleur
tieve kost wordt terugbetaald door de werknemer, in- s'il quitte volontairement l'entreprise ou est licencié
dien hij de onderneming vrijwillig verlaat of ontslagen pour motif grave dans l'année d'obtention du permis.
wordt omwille van dringende reden binnen het jaar
van het bekomen van het bewijs.
```

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Artikel 7. De werkgever neemt de kosten op zich die Article 7. L'employeur prend à sa charge les frais
verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Durée de validité
```

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Artikel 8. Deze CAO treedt in werking op 1 juli 2014 Article 8. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 11, 14, 16 en 17 van de 1er juillet 2014 et remplace les chapitres 11, 14, 16
CAO van 13 oktober 2011 betreffende de et 17 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851/C0/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Diverse arbeidsvoorwaarden - CAO - 12/06/2014 - CCT - Conditions de travail diverses - 4
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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

### social-security-act-1969 p-35f4577aaa34a59e285a205a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 25. Bij ontstentenis van een schriftelijk gedane toerekening, op het ogenblik van de betaling, door de schuldenaar van verschillende schulden, wordt de betaling op de oudste schuld toegerekend. De werkgever mag in geen geval zijn betaling voor een bepaalde regeling bestemmen.
```

### social-security-act-1969 p-e1d9374d5a02c4b78b0c6158 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 26. De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten.
De werkgever is verplicht het nadeel te herstellen dat de werknemer heeft geleden ingevolge de nalatigheid of de vertraging bij de overdracht van de bijdragen.
```

### social-security-act-1969 p-9552b0ce95cba5d65e815e13 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 27.[1 § 1. Erkende sociale secretariaten zijn sociale dienstverrichters zoals vermeld in art. 31ter, § 2, 1° van de wet van 29 juni 1981 betreffende de algemene beginselen van de sociale zekerheid der werknemers die krachtens hun erkenning de sociale bijdragen van hun aangesloten werkgevers innen met het oog op doorstorting aan de instellingen belast met de inning van de sociale zekerheidsbijdragen.
§ 2. De Koning stelt de voorwaarden vast waaronder sociale secretariaten van werkgevers door de Minister bevoegd voor de Sociale Zaken kunnen worden erkend ten einde in hoedanigheid van mandataris van hun aangeslotenen, de door deze wet bepaalde formaliteiten te vervullen. Hij bepaalt hun rechten en verplichtingen.
De Koning kan, aan de categorieën werkgevers die Hij bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, een financiële tussenkomst toekennen in de aansluitingskosten bij een erkend sociaal secretariaat, waarvan Hij het bedrag, de voorwaarden en de nadere regelen van de toekenning bepaalt.
De bedrijfsrevisoren van de sociale secretariaten brengen bij de Minister bevoegd voor de Sociale Zaken en bij de Rijksdienst voor Sociale Zekerheid binnen zestig dagen na de statutaire goedkeuring van het jaarverslag, schriftelijk verslag uit over de uitvoering van hun opdracht, inzonderheid met betrekking tot het boekhoudkundig plan door de Koning bepaald.
Het gebruik van de benaming " sociaal secretariaat " is uitsluitend voorbehouden aan de mandatarissen die overeenkomstig de door de Koning vastgestelde bepalingen als sociaal secretariaat erkend zijn.
De erkenning geeft aan het sociaal secretariaat het exclusieve recht om de door de aangesloten werkgevers verschuldigde bijdragen uitsluitend op girale wijze te innen en door te storten aan de Rijksdienst voor Sociale Zekerheid.
Bij gebreke aan deze specifieke erkenning is het een sociale dienstverrichter, zoals bedoeld in artikel 31ter, § 2, 1°, van voornoemde wet van 29 juni 1981 verboden tot de inning van bijdragen over te gaan.
§ 3. De erkenning als sociaal secretariaat kan worden ingetrokken door de Minister bevoegd voor de Sociale Zaken, op grond van een [3 ...]3 verslag van de [3 ...]3 Inspectie van de Rijksdienst voor Sociale Zekerheid en na advies van het Beheerscomité van de voormelde Rijksdienst dat de verantwoordelijken van het sociaal secretariaat hoort. Laatstgenoemden kunnen hun middelen ook schriftelijk uiteenzetten.
De beslissing tot intrekking kan onder meer gebaseerd worden op volgende elementen :
1° het feit dat het sociaal secretariaat, wetens en willens, de sociale wetgeving overtreedt of helpt te overtreden;
2° de vaststelling dat het aantal van de aangesloten werkgevers of van de door hen tewerkgestelde werknemers gedurende een ononderbroken periode van vier kwartalen lager is dan de door de Koning in de erkenningsvoorwaarden vastgestelde minima;
3° een manifest en blijvend gebrek aan kwaliteit, dat blijkt uit de resultaten van de kwaliteitsbarometer, zoals bepaald in artikel 27bis.
Het verslag van de in het eerste lid beoogde [3 inspectiedienst]3 bevat onder meer een gemotiveerd advies van de vermelde [3 dienst]3 betreffende de intrekking van de erkenning.]1
[4 ...]4
----------
(1)<W 2009-12-30/01, art. 51, 040; Inwerkingtreding : 01-01-2010>
(2)<W 2016-07-10/03, art. 20, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2017-09-30/01, art. 14, 066; Inwerkingtreding : 01-07-2017>
(4)<W 2022-02-28/04, art. 25, 081; Inwerkingtreding : 01-01-2022>
```

### judicial-code-part-5-seizure-1967 p-3b0566f3d0900b5922b51380 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1538. De koopsom wordt verdeeld zoals bepaald is in de titel "Evenredige verdeling".
HOOFDSTUK IV. _ Uitvoerend beslag onder derden.
```

### judicial-code-part-5-seizure-1967 p-4911d46653085f38af8a1eb3 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1539.De schuldeiser die een uitvoerbare titel bezit, kan bij deurwaardersexploot uitvoerend beslag onder derden leggen, op de bedragen en zaken die deze aan zijn schuldenaar verschuldigd zijn.
Het beslag kan ook slaan op schuldvorderingen met tijdsbepaling, voorwaardelijke of betwistbare schuldvorderingen die de schuldenaar toebehoren.
Bij stilzitten van zijn schuldenaar, kan de schuldeiser, met toepassing van artikel [1 5.242]1 van het Burgerlijk Wetboek, dezelfde rechtspleging instellen.
De artikelen 1452 tot 1455 vinden toepassing op het uitvoerend beslag onder derden; de tekst van die artikelen evenals die van artikel 1543 wordt in de akte van beslag overgenomen.
(Het beslag wordt bij deurwaardersexploot binnen acht dagen aan de beslagen schuldenaar aangezegd. Wanneer het beslag slaat op inkomsten bedoeld in de artikelen 1409, §§ 1 en 1bis, en 1410, bevat de aanzegging, op straffe van nietigheid, het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie.) <W 2006-07-20/39, art. 19, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
----------
(1)<W 2022-04-28/25, art. 9, 128; Inwerkingtreding : 01-01-2023>
```

### judicial-code-part-5-seizure-1967 p-85c9f15e2b233a0bf703ac4c (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1539bis. [1 Voor de toepassing van artikel 1539, eerste lid, kan de gerechtsdeurwaarder inlichtingen opvragen bij het centraal aanspreekpunt van de Nationale Bank van België via de overeenkomstig artikel 6, tweede lid, van de wet van 8 juli 2018 houdende organisatie van een centraal aanspreekpunt van rekeningen en financiële contracten en tot uitbreiding van de toegang tot het centraal bestand van berichten van beslag, delegatie, overdracht, collectieve schuldenregeling en protest, aangewezen centraliserende organisatie.
De centraliserende organisatie verstrekt de gerechtsdeurwaarder de volgende gegevens:
1° de identificatie van de bank of de banken en van de bankrekening of de bankrekeningen van de schuldenaar;
2° in voorkomend geval:
a) indien het beschikbare saldo gelijk is aan of groter is dan het bedrag waarop beslag wordt gelegd: de informatie dat het beschikbare bedrag toereikend is;
b) indien het beschikbare saldo lager is dan het bedrag waarop beslag wordt gelegd: het beschikbare saldo.]1
----------
(1)<Ingevoegd bij W 2024-05-15/03, art. 75, 138; Inwerkingtreding : 07-06-2024>
```

### work-rules-act-1965 p-b7666f49430ee2ba2d624a82 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 17. De straffen moeten, op straffe van nietigheid, uiterlijk de eerste werkdag na die waarop de tekortkoming is vastgesteld, door de werkgever of door zijn aangestelde ter kennis worden gebracht van degenen die ze hebben opgelopen.
Vóór de datum van de eerstvolgende uitbetaling van het loon moet de werkgever de opgelegde straf inschrijven in een register waarin tegenover de namen van de betrokken werknemers de datum, de reden, alsmede de aard van de straf en indien het een boete betreft, het bedrag ervan worden vermeld.
Het register moet worden voorgelegd telkens wanneer de bevoegde ambtenaren en beambten daarom verzoeken.
```

### work-rules-act-1965 p-2b5a10c4824fcdd6bcf8c73b (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 18. Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden.
```

### work-rules-act-1965 p-6ae8df0f967e47c7af5eac72 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 19. De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers. Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### employment-contracts-act-1978 p-8ba0eb4520ceea1dc8d2f0ea (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 23bis. <W 1985-07-18/33, art. 3, 011> De borgtochten die v��r de inwerkingtreding van deze wet toegekend werden, moeten aangepast worden aan de beschikkingen van de in artikel 23, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoelde collectieve arbeidsovereenkomsten en dit binnen een termijn van zes maanden die ingaat de dag waarop de werkgever gebonden is door de collectieve arbeidsovereenkomst.
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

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

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### labour-act-2026-05-18 p-14ab15153e444c56e1c751bc (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Individuele arbeidsbetrekkingen
Afdeling 1. - Versoepelingen op het vlak van de arbeidsreglementen
Onderafdeling 1. - Versoepeling van de verplichte vermelding van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-d7136951964ac595320683ee (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 2. In artikel 6, § 1, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt het eerste lid vervangen als volgt:
"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur."
Onderafdeling 2. - Invoering van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-1b288f306174d95be2235327 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 3. In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### work-rules-act-1965 p-452a68e64179b767dfbfa286 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 7. De Koning kan voor alle werkgevers of voor sommige categorieën van werkgevers, voor afdelingen van een inrichting of voor sommige categorieën van werknemers bepalen dat andere dan de bij artikel 6 voorgeschreven vermeldingen worden opgenomen.
Hij wint het advies in van het bevoegde paritair comité of van het betrokken paritair samengesteld orgaan, dat bij of krachtens een wet is ingesteld voor bepaalde categorieën van personen, waarop de verordening van toepassing is.
Dit advies wordt echter gegeven door de Nationale Arbeidsraad, wanneer de verordening behoort tot de bevoegdheid van verschillende paritaire comités of paritair samengestelde organen, of bij ontstentenis van dergelijke organen of comités.
De geraadpleegde instellingen delen hun advies mede binnen twee maanden nadat hun het verzoek daartoe werd gedaan, zoniet wordt er geen rekening mede gehouden.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5ddb4ada2ad459da8b3afead (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 7. § 1. Onder voorbehoud van de bijzondere bepalingen van deze Art. 7. § 1er. Sous réserve des dispositions particulières prévues dans
collectieve arbeidsovereenkomst worden de wijzigingen in de uurrege- cette convention collective de travail, les modifications aux horaires de
lingen van de onderneming doorgevoerd overeenkomstig de wet van travail applicables dans l’entreprise s’effectuent conformément aux
8 april 1965 tot instelling van de arbeidsreglementen. dispositions de la loi du 8 avril 1965 sur les règlements de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-6ba13dbf3f90aa4f3e23ad1e (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
§ 2. De termijn voor de bekendmaking in geval van wijziging van § 2. Le délai d’avertissement en cas de changement d’horaire de
uurregeling moet ook in het arbeidsreglement van de onderneming travail doit également être repris dans le règlement de travail de
worden opgenomen. Behoudens uitzonderlijke situaties bedraagt de l’entreprise. Sauf situations exceptionnelles, le délai d’avertissement est
termijn voor de bekendmaking ten minste 24 uren vooraf. d’au moins 24 heures à l’avance.
HOOFDSTUK II. — Gewoon arbeidsregime 8 uren per dag CHAPITRE II. — Régime normal de travail 8 heures par jour
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7c01af376eb7e157d3a945 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 8. De normale wekelijkse arbeidsduur is vastgesteld op 40 uren Art. 8. La durée hebdomadaire normale du travail est fixée à
en is verdeeld over de eerste vijf dagen van de week met verplichte rust 40 heures et est répartie sur les cinq premiers jours de la semaine avec
op zaterdag en op zondag. repos obligatoire le samedi et le dimanche.
HOOFDSTUK III. — 9 uren per dag CHAPITRE III. — 9 heures par jour
Uitvoering van artikel 7 van het koninklijk besluit nr. 213 mise en œuvre de l’article 7 de l’arrêté royal n° 213
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-7226e24eb8d650abd60e7b1a (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 46. De voorzitter van het paritair comité brengt de werkgever Art. 46. Le président de la commission paritaire informe l’employeur
binnen 8 dagen op de hoogte van de beslissing van het beperkt comité. dans les 8 jours de la décision arrêtée par le comité restreint.
Indien binnen de in artikel 45 bedoelde termijn geen beslissing wordt A défaut d’une décision dans le délai visé à l’article 45, la convention
genomen, wordt de toetredingsovereenkomst of -akte als goedgekeurd d’adhésion ou l’acte d’adhésion est considéré comme ayant été
beschouwd. approuvé.
In geval van een gemotiveerde weigering tot goedkeuring binnen de En cas de refus motivé d’approbation dans le délai visé à l’article 45,
in artikel 45 bedoelde termijn, kan de toetredingsovereenkomst of -akte la convention ou l’acte d’adhésion ne peuvent être considérés comme
niet worden beschouwd als opgesteld in uitvoering van huidige ayant été établis en exécution de cette convention.
overeenkomst.
72206 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
Onderafdeling 3. — Uitvoering Sous-section 3. — Mise en oeuvre
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-bbca4ea927b4351ad55967ff (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 47. § 1. De werkgever voegt de uurroosters bij zijn arbeidsregle- Art. 47. § 1 . L’employeur joint les horaires de travail à son règlement
ment. Die toevoeging brengt, tijdens de toepassingsduur, van rechts- de travail. Cet ajout entraîne de plein droit modification du règlement
wege de wijziging van het arbeidsreglement mee. de travail pendant la période d’application.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-95efa71ecbf6996162f5d611 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de § 2. Les ouvriers sont préalablement informés, par la voie d’affichage
gebouwen van de onderneming of op de bouwplaatsen, ingelicht over dans les locaux de l’entreprise ou sur les chantiers, de l’horaire
het wekelijkse uurrooster dat voortvloeit uit het gebruik van het bij hebdomadaire de travail résultant de l’utilisation du crédit visé à
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-85285b7dac88069920fbc1ed (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 4. De bepalingen van deze collectieve arbeidsovereenkomst doen Art. 4. Les dispositions de cette convention collective de travail ne
geen afbreuk aan de beschikbaarheidstijd zoals vastgesteld door het portent pas préjudice au temps de disponibilité tel que défini par
koninklijk besluit van 10 augustus 2005. l’arrêté royal du 10 août 2005.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-f4ba973c8d0872ff68229ba0 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 5. De bepalingen van deze overeenkomst zijn van toepassing op Art. 5. Les dispositions de cette convention s’appliquent aux
de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld. travailleurs visés à l’article 1er qui sont occupés dans un régime de
travail à temps plein.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-728b18771bc62a5ca8288666 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 6. Mits naleving van de toepasselijke procedures kan de Art. 6. Dans le respect des procédures applicables, l’employeur peut
werkgever de productietijd, de werktijd en de in de onderneming adapter le temps de production, la durée du travail et les horaires de
toegepaste uurregelingen aanpassen aan de schommelingen in de travail appliqués dans l’entreprise en fonction des variations dans
activiteit van de onderneming. l’activité de l’entreprise.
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

### wage-protection-act-1965 p-108b51f52b5063f881e7e644 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
----------
(1)<W 2018-12-14/02, art. 10, 031; Inwerkingtreding : 01-01-2018>
HOOFDSTUK II. - Bescherming van het loon
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### wage-protection-act-1965 p-39d0d6820583596981ad297f (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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

### wage-protection-act-1965 p-22343d68d3e75b7ac8e3811e (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066, lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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

### wage-protection-act-1965 p-ca366a481a38343dde0b8a74 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 23
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### wage-protection-act-1965 p-ee54c8afcd48a3d18e963bd8 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 24-26
HOOFDSTUK VI. - Procedure betreffende de overdracht van het loon.
```

### wage-protection-act-1965 p-ca2f965b1623eaa1f68a9a24 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 27-28, 28bis, 29-31, 31bis, 32-34, 34bis, 35
HOOFDSTUK VI/1. [1 - Hoofdelijke aansprakelijkheid voor de betaling van het loon]1
Afdeling 1. - [1 Algemene regeling]1
```

### work-rules-act-1965 p-6ff3396d430c1d2b7d62871b (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van een bevoegd paritair comité, op voorstel van de Nationale Arbeidsraad:
1° de bepalingen van de wet, hetzij zonder meer, hetzij met zekere aanpassingen, algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;
2° de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet.
Het paritair comité of de Nationale Arbeidsraad kunnen over het voorstel alleen dan op geldige wijze beraadslagen en beslissen, indien de helft van de leden die de werkgevers en de helft van de leden die de werknemers vertegenwoordigen, aanwezig zijn.
Het voorstel moet eenparig worden aangenomen door de aanwezige leden.
De voorzitters, ondervoorzitters, adviseurs, (...) en secretarissen zijn niet stemgerechtigd, met uitzondering van de ondervoorzitters van de Nationale Arbeidsraad. <KB 01-03-1971, art. 15>
HOOFDSTUK II. _ Arbeidsreglement.
Afdeling 1. _ Algemene bepalingen.
```

### work-rules-act-1965 p-8ad2e9a4d83318daac06f839 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 4.De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken.
De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen.
[1 Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd. De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd.]1
Onverminderd de wettelijke en reglementaire bepalingen mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld.
[De [1 in het vierde lid]1 bedoelde afwijkingsmogelijkheid is niet van toepassing op de personen van wie de rechtspositie eenzijdig door de overheid is geregeld.] <W 2002-12-18/55, art. 3, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### posting-act-2002 p-f249017e6f302403c854b228 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 7/3. [1 De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, en van het naleven van de bepalingen onder titel II, hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-963fa7e66d09dced1b8bf5f7 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 8.<W 2006-12-27/30, art. 142, 002; Inwerkingtreding : 01-04-2007> De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven.
[1 ...]1
[2 Het huidige artikel is niet van toepassing op de werkgever die een bestuurder tewerkstelt in België in het kader van activiteiten in de sector van het wegvervoer.]2
----------
(1)<W 2016-12-11/03, art. 10, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 16, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-732bbec2483bbe5e946367b6 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 8bis.<Ingevoegd bij W 2007-06-03/81, art. 2; Inwerkingtreding : 02-08-2007> De werknemers die zijn of werden [1 gedetacheerd]1 in België kunnen in België een rechtsvordering instellen om de rechten die Hoofdstuk II van deze wet hen toekent te doen gelden, onverminderd, in voorkomend geval, de mogelijkheid om, conform de geldende internationale overeenkomsten inzake rechterlijke bevoegdheid, een rechtsvordering in te stellen in een andere Staat.
----------
(1)<W 2020-06-12/05, art. 8, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-2002 p-1c695a281b5785ca6d174432 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 1/1.[1 Deze wet is de omzetting van :
1° de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten;
2° de richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van Richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van Verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het informatiesysteem interne markt ("de IMI-verordening");]1
[2 3° de richtlijn (EU) 2018/957 van het Europees Parlement en de Raad van 28 juni 2018 tot wijziging van richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten;]2
[3 4° de Richtlijn (EU) 2020/1057 van het Europees Parlement en de Raad van 15 juli 2020 tot vaststelling van specifieke regels met betrekking tot Richtlijn 96/71/EG en Richtlijn 2014/67/EU wat betreft de detachering van bestuurders in de wegvervoersector en tot wijziging van Richtlijn 2006/22/EG wat betreft de handhavingsvoorschriften en Verordening (EU) nr. 1024/2012.]3
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 6, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2020-06-12/05, art. 3, 005; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 5, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-f04b6fa963e2b9ea466e9cbf (cited by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 2.[1 Voor de toepassing van deze wet moet worden begrepen onder :
1° werknemers : de personen die, op basis van een overeenkomst, arbeidsprestaties verrichten tegen loon en onder het gezag van een andere persoon;
2° gedetacheerde werknemers : de personen bedoeld in de bepaling onder 1° die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
Om te bepalen of deze personen tijdelijk arbeidsprestaties verrichten in België, moeten alle feitelijke elementen die hun werk en situatie kenmerken, worden onderzocht. Deze feitelijke elementen kunnen met name omvatten :
a) het werk dat voor een bepaalde periode wordt verricht in België;
b) de datum waarop de detachering begint;
c) de situatie voor de werknemer die wordt tewerkgesteld in België en die op die manier wordt gedetacheerd in een ander land dan die waar of van waaruit hij gewoonlijk zijn arbeid verricht in de zin van Verordening (EG) nr. 593/2008 (Rome I) en/of de wet van 14 juli 1987 houdende goedkeuring van het Verdrag inzake het recht dat van toepassing is op verbintenissen uit overeenkomst, van het Protocol en van twee Gemeenschappelijke Verklaringen, opgemaakt te Rome op 19 juni 1980;
d) het feit dat de werknemer die op die manier wordt tewerkgesteld in België, na de beëindiging van de werkzaamheden of de dienstverrichting waarvoor hij was gedetacheerd naar België, terugkeert of geacht wordt zijn activiteit te hernemen in het land van waaruit hij werd gedetacheerd;
e) de aard van de activiteiten;
f) de werkgever die de werknemer detacheert, zorgt voor het vervoer, de kost en inwoon of accommodatie of dat deze door hem wordt terugbetaald en waar dit het geval is, op welke wijze hierin is voorzien of op welke manier dit wordt terugbetaald;
g) alle eerdere tijdvakken waarin dezelfde of een andere gedetacheerde werknemer de betrokken werkzaamheden heeft verricht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 2° aanvullen;
3° werkgevers : de natuurlijke personen of rechtspersonen die werknemers bedoeld in de bepaling onder 2° tewerkstellen en van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten.
Om vast te stellen of deze onderneming daadwerkelijk substantiële activiteiten verricht, wordt een algemene beoordeling uitgevoerd van alle feitelijke elementen die, gedurende een langere periode, kenmerkend zijn voor de activiteiten die deze onderneming verricht in de lidstaat waar zij is gevestigd en, zo nodig, in België. Deze elementen kunnen met name omvatten :
a) de plaats waar de onderneming haar statutaire zetel heeft en haar administratie wordt verricht, waar zij kantoren heeft, belastingen en socialezekerheidspremies betaalt, en waar zij, indien van toepassing, overeenkomstig het nationale recht een vergunning voor de uitoefening van een beroep heeft of is ingeschreven bij kamers van koophandel of beroepsorganisaties;
b) de plaats waar gedetacheerde werknemers worden aangeworven en van waaruit ze worden gedetacheerd;
c) het recht dat van toepassing is op de overeenkomsten van de onderneming met haar werknemers, enerzijds, en haar klanten, anderzijds;
d) de plaats waar de onderneming haar belangrijkste ondernemingsactiviteiten ontplooit en waar zij administratief personeel heeft;
e) het aantal uitgevoerde overeenkomsten en/of de grootte van de omzet in het land van vestiging, rekening houdend met onder andere de specifieke situatie van nieuwe ondernemingen en kleine en middelgrote ondernemingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 3° aanvullen.
```

### posting-act-2002 p-8a32ba4b89e327101300a253 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
4° verbindingspersoon : natuurlijke persoon die wordt aangewezen door de werkgever om, voor rekening van deze laatste, het contact te verzekeren met de ambtenaren aangewezen door de Koning en met wie contact kan worden opgenomen door deze laatsten om elk document of advies te bezorgen of in ontvangst te nemen dat betrekking heeft op de tewerkstelling van de werknemers gedetacheerd in België zoals bijvoorbeeld de documenten bepaald bij of krachtens artikel 7/1, §§ 1 en 2, in artikel 6quinquies en 6sexies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten en in artikel 15bis, §§ 2 en 3, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;]1
[2 5° [3 activiteiten in de sector van het wegvervoer : activiteiten van wegvervoer voor rekening van derden die onder de bevoegdheid vallen van :
- het Paritair Comité voor de petroleumnijverheid en -handel;
- het Paritair Comité voor het bouwbedrijf;
- het Paritair Comité voor de handel in brandstoffen;
- het Paritair Comité voor het vervoer en de logistiek; en
- het Paritair Comité voor de bewakings- en/of toezichtsdiensten.
De Koning kan de lijst van paritaire comités bedoeld in de bepaling onder 5° aanpassen, na advies van de Nationale Arbeidsraad;]3]2
[3 6° bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land of omgekeerd, van een land naar het land van vestiging van de werkgever;]3
[3 7° gecombineerd vervoer: het goederenvervoer tussen landen waarbij de vrachtwagen, de aanhangwagen, de oplegger met of zonder trekker, de wissellaadbak of de container van twintig voet en meer gebruik maken van de weg voor het eerste of het laatste gedeelte in het traject, en voor het andere gedeelte, van het spoor of de binnenwateren, of van een zeetraject wanneer dat traject meer bedraagt dan 100 kilometer hemelsbreed gemeten, en het begin- of eindvervoer over de weg verrichten :
- hetzij tussen de laadplaats van de goederen en het dichtstbij gelegen geschikte station van inlading, voor wat het beginvervoer betreft, en tussen het dichtstbij gelegen geschikte station van uitlading en de losplaats van de goederen, voor wat het eindvervoer betreft;
- hetzij binnen een afstand van ten hoogste 150 kilometer hemelsbreed gemeten, vanaf de rivier- of zeehaven van in- of van uitlading.]3
----------
(1)<W 2016-12-11/03, art. 2, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2020-06-12/05, art. 4, 005; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 6, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-a16b264f5dc946b5dc2e8a82 (context by lk-90bbca6b-f1dd-4fe5-aca3-9693e1b938c8)

```text
Art. 7/2.[1 § 1. Voorafgaandelijk aan de tewerkstelling van de in België gedetacheerde werknemers, moet de werkgever een verbindingspersoon aanwijzen en, volgens de nadere regels bepaald door de Koning, deze aanwijzing meedelen aan de door de Koning aangewezen ambtenaren.
Deze paragraaf is niet van toepassing op de werkgever die een bestuurder in België tewerkstelt in het kader van activiteiten in de sector van het wegvervoer.
§ 2. Voorafgaand aan de tewerkstelling in België van een bestuurder in het kader van activiteiten in de sector van het wegvervoer, moet de werkgever een vervoersmanager of een andere contactpersoon aanduiden in het land van vestiging van de werkgever, die voor rekening van de werkgever optreedt als tussenpersoon met de door de Koning aangewezen ambtenaren en met wie documenten of berichten kunnen worden uitgewisseld.
De werkgever deelt via de detacheringsverklaring, zoals bedoeld naargelang het geval, in paragraaf 1 of paragraaf 2 van artikel 7/1/2, de contactgegevens mee van deze vervoersmanager of deze andere contactpersoon aan de door de Koning aangewezen ambtenaren.]1
----------
(1)<W 2022-06-19/01, art. 14, 006; Inwerkingtreding : 11-07-2022>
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

### wage-protection-act-1965 p-477ee77ee1ebe7f5952ea077 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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

### wage-protection-act-1965 p-d547d9837a930b09b7cb8436 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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

### wage-protection-act-1965 p-76657260942f455ee2aa99c3 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/7. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van de Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode;
2° illegaal verblijf : de aanwezigheid op het grondgebied van een vreemdeling die niet of niet langer voldoet aan de voorwaarden voor de toegang tot en het verblijf op het grondgebied;
3° opdrachtgever : elke natuurlijke persoon of rechtspersoon die opdracht geeft om tegen een prijs activiteiten uit te voeren of te laten uitvoeren;
4° aannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te laten uitvoeren;
5° hoofdaannemer : de aannemer die, in een keten van onderaannemers, geen intermediaire aannemer is;
6° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
7° onderaannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, de aan de aannemer toevertrouwde activiteit of een onderdeel ervan tegen een prijs uit te voeren of te laten uitvoeren;
8° inspectie : de sociaal inspecteurs bedoeld in artikel 17 van het Sociaal Strafwetboek;
9° gemelde werkgever : de tewerkstellende aannemer of onderaannemer, waarop de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving in de zin van artikel 49/2 van het Sociaal Strafwetboek betrekking heeft;
10° nog verschuldigd loon : het loon dat verschuldigd is aan de illegaal verblijvende onderdaan van een derde land door zijn werkgever maar die nog niet door deze werkgever werd betaald, met uitzondering van de vergoedingen waarop deze illegaal verblijvende onderdaan van een derde land recht heeft ingevolge de beëindiging van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 21, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-71ad8c03c400db214f5238df (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/8.[1 In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld.
De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.
Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever.
De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon.]1
----------
(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>
Afdeling 3. [1 - Databank voor de controle op loonschulden]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 159, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-e372d16a9321f75c2874ce2b (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/9. [1 De aannemer, buiten het kader van een keten van onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid zijn de aannemer en de intermediaire aannemer hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 23, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-daf4d9b19afc56b01a79c150 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/10. [1 In geval van een keten van onderaannemers zijn de hoofdaannemer en intermediaire aannemer die op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, hoofdelijk aansprakelijk voor de betaling van het door hun onrechtstreekse onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in hun voordeel vanaf het ogenblik dat zij op de hoogte waren van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 24, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-3c7653b30a5a60bb8d515d90 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/11. [1 § 1. De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, buiten het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door zijn aannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht vanaf het ogenblik dat hij op de hoogte was van voormeld feit en gepresteerd in het kader van zijn overeenkomst met deze aannemer. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
De opdrachtgever die op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, in het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door voormelde onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in zijn voordeel vanaf het ogenblik dat hij op de hoogte was van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
§ 2. Paragraaf 1 is niet van toepassing op de opdrachtgever - natuurlijke persoon die activiteiten uitsluitend voor privédoeleinden laat uitvoeren.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 25, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-777fb6514578df9cc50e45a4 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/12. [1 De gemelde werkgever plakt een afschrift van de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in artikel 49/2, vierde lid, 3°.
De hoofdelijk aansprakelijke bedoeld in de artikelen 35/9 tot 35/11 plakt, op de plaats bedoeld in artikel 49/2 van hetzelfde Wetboek, een afschrift van de ontvangen kennisgeving aan, indien de gemelde werkgever de aanplakking bedoeld in het eerste lid niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 26, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-941cdaff49f9648ee7c2d504 (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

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

### wage-protection-act-1965 p-c52db8eeea98f7f32638b2e6 (cited by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6/7. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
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
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van 
[... 2394 more characters]
```

### wage-protection-act-1965 p-eca5808de5888934ed7d9daf (context by lk-94396d73-d772-4f24-80c5-d89f938bab5a)

```text
Art. 35/6/4. [1 De gemelde werkgever plakt een afschrift van de in artikel 49/3 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in genoemd artikel 49/3.
De hoofdelijk aansprakelijke personen bedoeld in de artikelen 35/6/1 tot 35/6/3 plakken, op de plaats bedoeld in artikel 49/3 van hetzelfde Wetboek, een afschrift van de ontvangen kennisgeving aan, indien de gemelde werkgever de aanplakking bedoeld in het eerste lid van dit artikel niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 16, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-d23edd388901c431da9d016f (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 9. Het loon moet op gezette tijden, ten minste tweemaal in de maand, met een tussenpoos van ten hoogste zestien dagen, worden uitbetaald, behalve wat betreft:
1° het loon van de bedienden, dat ten minste om de maand moet worden uitbetaald;
2° het commissieloon van de handelsvertegenwoordigers, uitbetaald volgens de bepalingen van de wet tot instelling van het statuut van de handelsvertegenwoordigers;
3° het commissieloon van andere werknemers dan de handelsvertegenwoordigers, dat ten minste om de drie maanden moet worden uitbetaald.
4° de aandelen in de winst en andere gelijksoortige prestaties, waarvan de betaling geschiedt overeenkomstig het akkoord tussen partijen, het werkplaatsreglement of enig ander vigerend reglement.
Bij vooruitbetaling moet het bedrag bij benadering overeenstemmen met het verschuldigde netto-loon.
In de gevallen waarin het loon ten minste tweemaal in de maand moet betaald worden, moet een van die betalingen een definitieve betaling uitmaken van het loon van de maand.
Voor de werknemers die betaald worden tegen tariefloon, taakloon of akkoordloon moet evenwel een gedeeltelijk of definitieve betaling ten minste om de maand geschieden.
(Van het bepaalde in het eerste lid kan worden afgeweken bij beslissing van het bevoegde paritair comité door de Koning algemeen verbindend verklaard.) <KB 1-3-1971, art. 16, 2°>
(Onverminderd het bepaalde in het eerste en derde lid, moet het loon worden uitbetaald op de tijdstippen en binnen de termijnen die worden bepaald door een collectieve arbeidsovereenkomst.
Bij ontstentenis van een collectieve arbeidsovereenkomst, moet het loon worden uitbetaald op de tijdstippen en binnen de termijnen die zijn vastgesteld in het arbeidsreglement of in enig ander vigerend reglement; de bepalingen van deze reglementen mogen de datum van uitbetaling van het loon niet later vaststellen dan de zevende werkdag na de arbeidsperiode waarover de uitbetaling geschiedt.
Bij ontstentenis van een collectieve arbeidsovereenkomst of van bepalingen in het arbeidsreglement of in enig ander vigerend reglement, moet het loon uiterlijk worden uitbetaald op de vierde werkdag na de arbeidsperiode waarvoor de uitbetaling geschiedt.) <W 1985-06-27/32, art. 2, 003>
```

### wage-protection-act-1965 p-75a485429338605511a09961 (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 9bis. <KBN225 7-12-1983,art. 13> § 1. Bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 moet het gewone loon voor elk uur dat verricht werd boven de grens van 40 uren of boven een lagere grens, zoals vastgesteld ingevolge een collectieve arbeidsovereenkomst, betaald worden op hetzelfde ogenblik en vastgesteld worden op dezelfde manier als het loon dat verschuldigd is voor de betaalperiode gedurende dewelke de inhaalrust is toegekend geworden.
Wanneer de inhaalrust wegens het bepaalde in artikel 26bis, § 3, vierde lid, van dezelfde wet niet wordt toegekend, wordt het loon dat verschuldigd blijft betaald op het einde van de in dat lid bepaalde termijn van zes maanden en wordt het op dezelfde manier vastgesteld als het loon dat op dat ogenblik zou verschuldigd geweest zijn.
Wanneer de inhaalrust niet kan worden toegekend vóór het einde van de opzeggingstermijn of vóór het einde van de overeenkomst voor een bepaalde tijd of een duidelijk omschreven werk of wanneer zonder opzegging een einde wordt gemaakt aan een overeenkomst voor onbepaalde tijd, moet het loon overeenkomstig artikel 11 worden betaald en moet het op dezelfde manier worden vastgesteld als het loon dat verschuldigd is of zou verschuldigd geweest zijn op het ogenblik van het einde van de arbeidsovereenkomst.
§ 2. In geval overwerk wordt verricht dat recht geeft op overloon overeenkomstig artikel 29 van dezelfde wet, moet het overloon betaald worden volgens de bepalingen van artikel 9 van deze wet.
```

### wage-protection-act-1965 p-6a410b15810918ced20ab331 (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 9ter. <W 1985-01-22/30,art. 85, 002> In geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst.
Wanneer op de dag dat de arbeidsovereenkomst een einde neemt of op het einde van de bij collectieve arbeidsovereenkomst vastgestelde periode, de werknemer minder heeft gewerkt dan de overeengekomen gemiddelde arbeidsduur, blijft het hem uitbetaalde loon verworven en kan het niet in mindering worden gebracht van het nog verschuldigde loon.
Heeft hij daarentegen meer uren gepresteerd, dan is hem het loon voor die meer gepresteerde arbeidsuren verschuldigd.
```

### wage-protection-act-1965 p-2b225a83c3dc96caba21ac85 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 9quater. <W 1985-01-22/30, art. 84, § 1, 002> Bij toepassing van een arbeidsstelsel op basis van artikel (20, § 2, 20bis, en 26bis van de arbeidswet van 16 maart 1971) (en van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten), moet de werknemer worden ingelicht (, hetzij in papieren vorm, hetzij in elektronische vorm,) over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten. <W 1985-01-22/30, art. 84, § 2, 002> <W 1989-12-22/31, art. 184, 004; Inwerkingtreding : 09-01-1990> <L 2007-06-03/81, art. 21, 019; Inwerkingtreding : 02-08-2007>
(De Koning stelt de nadere regelen voor de toepassing van dit artikel vast.) <W 1985-01-22/30, art. 84, § 3, 002>
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3)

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

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-ac0a9482-11ca-4091-ab88-76af187ee4b3, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-920ef5bdbb166703e504bb67 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15bis. <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003> § 1. Dit hoofdstuk is van toepassing op de personen tewerkgesteld in de overheidsdiensten als bedoeld in artikel 1, 3°, van het koninklijk besluit van 28 september 1984.
§ 2. In dit hoofdstuk dient te worden verstaan onder :
1° "de wet van 19 december 1974" : de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
2° "het koninklijk besluit van 28 september 1984 : het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° "het gemeenschappelijk comité voor alle overheidsdiensten : het comité bedoeld in artikel 3, § 1, 3°, van de wet van 19 december 1974;
4° "het bevoegde onderhandelingscomité" : één van de onderhandelingscomités als bedoeld in artikel 5, § 1, van de wet van 19 december 1974;
5° "het bevoegde overlegcomité" : één van de overlegcomités opgericht krachtens artikel 10 van de wet van 19 december 1974.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreg
[... 3289 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-061adcc0428125625676735f (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 13. De sectorale regeling van de flexibele arbeidsweek die door Art. 13. Le régime sectoriel de la semaine de travail flexible a pour
deze collectieve arbeidsovereenkomst wordt geregeld, beoogt de objectifs de réduire le nombre de journées de chômage temporaire et de
vermindering van het aantal dagen tijdelijke werkloosheid en de limiter le recours aux heures supplémentaires, en aménageant les
beperking van de overuren, door een flexibele aanpassing van de horaires de travail sur une base flexible.
uurregelingen.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-4c6755daf3ddabd1c4e30fa6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 14. De sectorale regeling van de flexibele arbeidsweek is een Art. 14. Le régime sectoriel de la semaine de travail flexible est une
alternatief voor de regeling die door artikel 20bis van de arbeidswet van alternative au régime organisé par l’article 20bis de la loi du 16 mars 1971
16 maart 1971 wordt georganiseerd. sur le travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-06a7ed563dfa6e815a3e71f2 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15. De toepassing van de sectorale regeling van de flexibele Art. 15. L’utilisation du régime sectoriel de la semaine de travail
arbeidsweek impliceert dat gedurende de toepassingsperiode afstand flexible entraîne renonciation, durant la période d’application, à
wordt gedaan van de toepassing van de in artikel 12 bedoelde l’application du régime général visé à l’article 12.
algemene regeling.
72202 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
Onderafdeling 2. — Bijkomende uren Sous-section 2. — Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-331e98202154f4e01629c650 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
artikel 16 of 30 bedoelde krediet. l’article 16 ou à l’article 30.
Afdeling 3. — Naleving van de gemiddelde arbeidsduur Section 3. — Respect de la durée moyenne de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b0665986d6383a1879dfd4a3 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 11. De in toepassing van artikel 7 van het koninklijk besluit Art. 11. Les heures prestées conformément à l’article 7 de l’arrêté
nr. 213 van 26 september 1983 gepresteerde uren moeten afzonderlijk royal n° 213 du 26 septembre 1983 doivent figurer séparément sur le
worden ingeschreven op de loonafrekening van de betaalperiode décompte de paie afférant à la période de paie pendant laquelle elles
tijdens de welke zij werden gepresteerd. ont été prestées.
HOOFDSTUK IV. — 9 uren per dag - flexibele arbeidsweek CHAPITRE IV. — 9 heures par jour - semaine de travail flexible
Afdeling 1. — Algemene regeling Section 1re. — Régime général
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-badb52f22fad658b3165838c (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 12. Deze overeenkomst raakt niet aan het recht van de bij arti- Art. 12. Cette convention ne porte pas préjudice au droit qu’ont les
kel 1 van deze overeenkomst bedoelde ondernemingen te kiezen voor entreprises visées à l’article 1er d’opter pour une application du régime
de toepassing van de algemene regeling van de flexibele arbeidsweek, général de la semaine de travail flexible, tel qu’il est organisé par les
zoals georganiseerd door de bepalingen van artikel 20bis van de dispositions de l’article 20bis de la loi sur le travail du 16 mars 1971.
arbeidswet van 16 maart 1971.
Afdeling 2. — Sectorale regeling Section 2. — Régime sectoriel
Onderafdeling 1. — Principe Sous-section 1re. — Principe
```

