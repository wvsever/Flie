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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 }
]
```

## lk-41b4413e-b2e0-4eb6-988c-dd250bb86702

- inputSha256: `c26cede54601493928130705524cef3aeb6ca0fac7c5c1e74b0c15dc5ce2d3ca`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-46c576217fa5677f118497c6 (context), employment-contracts-act-1978-recopy-2026-12/p-1c972e5af98b8af4c7ce8661 (cited), employment-contracts-act-1978-recopy-2026-12/p-9d3c9032c2c633a8e3b973d3 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41b4413e-b2e0-4eb6-988c-dd250bb86702","kind":"deadline","title":"Homeworker unfit for work: inform the employer immediately and deliver a medical certificate within two working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk."}],"actor":{"text":"Homeworker unfit for work due to illness or accident.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately and sends or hands over a medical certificate within two working days of the start of incapacity.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Force majeure; a collective agreement or work rules may set another term.","evidenceIds":["e3","e5"]},{"text":"Arts. 119.3 to 119.12, including this article, do not apply to employees covered by the National Labour Council collective agreement on telework (art. 119.1, § 2).","evidenceIds":["e6"]},{"text":"The same articles do not apply to employees outside the Act of 5 December 1968 on collective agreements whom the King has placed under a special telework scheme (art. 119.1, § 2, second paragraph).","evidenceIds":["e9"]}],"timing":[{"text":"Certificate within 2 working days from the day of incapacity.","evidenceIds":["e2"]}],"quantities":[{"text":"Certificate after the prescribed time: pay may be refused for the days of incapacity before the day on which the certificate is handed over or sent.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 119.9 derogates from art. 31, § 2, first and second paragraphs. Under that general rule a certificate is due only where a collective agreement, the work rules or the employer asks for it; the homeworker owes it in every case. Do not apply this record to other workers; their rule is in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (force majeure). No claim text changed.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns sickness notice and guaranteed wage of homeworkers, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Added the telework exclusion of art. 119.1, § 2, with its quote, because it limits who this article reaches.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e8"],"note":"Start of the telework exclusion in Art. 119.1, para. 2, the latest part of the wording in this record. The notification rule of Art. 119.9 itself has applied since 1 March 1997."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a

- inputSha256: `c87aeb306143106bc5d0a430d97a8f09e3570938833834e99df0257eb6171f15`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (context), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (cited), incapacity-return-to-work-act-2025-12-19/p-d82f105ea780fdf6e9f32c62 (cited), incapacity-return-to-work-act-2025-12-19/p-8ee9ab378bd83844d113fcc7 (cited), incapacity-return-to-work-act-2025-12-19/p-92c7e7c522d99bf1941b0b62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a","kind":"exception","title":"No employer guaranteed wage for a new non-occupational incapacity arising during adapted or other work under art. 100 § 2 of the health insurance law","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-77ef0f9480dc152ee49523b6","quote":"Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e7","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-d82f105ea780fdf6e9f32c62","quote":"Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e8","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-8ee9ab378bd83844d113fcc7","quote":"Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a manual worker (art. 52 § 5) or white-collar employee (art. 73/1) performing adapted or other work with the authorisation provided by art. 100 § 2 of the coordinated health insurance law of 14 July 1994.","evidenceIds":["e1","e2"]},"action":{"text":"Owes no guaranteed wage for an incapacity due to non-occupational illness or a non-work accident that arises during the period of adapted or other work.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The new incapacity arises during the period in which the adapted or other work is performed.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The wording 'tijdens de periode van uitvoering' in article 73/1 was introduced by the Act of 19 December 2025, art. 41, in force 1 January 2026.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 5, and 73/1. Who pays instead (the health insurer) is not stated in this source. Article 100 § 2 of the 1994 law was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage during adapted work, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Start of the wording quoted in this record (arts. 52, § 5, and 73/1). It applies to incapacities that occur from 1 January 2026 (Act of 19 December 2025, art. 42). Before that the exclusion covered twenty weeks from the start of the adapted or other work (arts. 40 and 41 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03

- inputSha256: `66588b797ed408cf142f579242a0d29e63c1056d652e9b6598ca62001909ae0d`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03","kind":"financial","title":"Technical disruption in the undertaking suspends a manual worker's contract; the worker keeps the normal wage during a period of seven days from the date of the disruption, for the days of ordinary activity in it (art. 56), the day interrupted and paid under art. 27 counting as the first, and loses it by refusing suitable replacement work (Employment Contracts Act art. 49, section 1, first to third paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Nochtans is die weigering op zichzelf geen dringende reden"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e13","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"moet eveneens worden verdaagd zolang"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of a manual worker whose contract is suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"The performance of the contract is suspended in case of a technical disruption in the undertaking; during a period of seven days from the date of the disruption the worker keeps the right to the normal wage, within the limit of art. 56 (see the conditions) (art. 49, section 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e6","e7","e8","e13"]},{"text":"Art. 51bis (cumulative): a suspension under art. 49 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e14"]},{"text":"Within the period of seven days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e16","e15","e17","e18","e19"]}],"exceptions":[{"text":"The worker loses the seven days' wage if he refuses any replacement work that matches his physical and intellectual abilities and is compatible with his professional qualification; that refusal is not in itself an urgent reason justifying termination of the contract (art. 49, section 1, third paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The seven days run from the date of the technical disruption; the working day interrupted by the disruption and paid to the worker under art. 27 counts as the first of the seven days (art. 49, section 1, second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","These paragraphs carry no amendment footnote in the consolidation (the section number '1' was added by the Act of 22 June 2012, in force 1 October 2012); their original entry into force was not read. Art. 49 does not say whether the seven days of the period are calendar days or working days; that stays unknown here. Art. 56 settles only which days in the period are paid.","The notices to the RVA and their six-day wage sanction (record lk-9f951b8b-0e76-472d-a2ee-a0c01df27704), the director's refusal of recognition (lk-7823248d-f82c-451b-a357-277e5dd9182c), the works-council information (lk-3c3205df-d0b1-4d97-a559-66fc9e84750b) and the monthly first-day notice of section 2 (lk-5773e314-e4ff-483e-a247-4d7e4060ecfb; its sanction lk-fc92807d-2576-445a-a9fe-c919678c198a) are separate records. Sector agreements of PC 124 on technical disruption, if any, were not read.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the suspension and the seven days' normal wage with the art. 27 first day and the replacement-work exception.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: suspension and seven days' normal wage under art. 49, section 1, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 49 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 51bis, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96

- inputSha256: `d73583e47c860a3825ce43a19fc14d942ace9e832487fe92be2f65736db0beea`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96","kind":"deadline","title":"Employment Contracts Act art. 51, § 2 (default regime, not joint committee 124): an economic suspension or partial work of manual workers is notified to them at least seven days ahead, by posting or in writing to each worker","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;\n2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e12","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."}],"actor":{"text":"Employer that suspends the contracts of manual workers, or introduces partial work, for lack of work for economic reasons where no royal decree under art. 51, § 1, regulates its sector.","evidenceIds":["e1"]},"action":{"text":"Gives notice by posting in a clearly visible place in the premises of the undertaking, or by a written notice to each worker made unemployed.","evidenceIds":["e2","e6"]},"conditions":[{"text":"The contract can be suspended only once the worker has been granted all the full days of compensatory rest due (art. 51bis; lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e9"]},{"text":"The posted notice states: the workers concerned (name, first names and social security number) or the sections where work is suspended; the number and dates of the days of unemployment for each worker; the start and end date; and the commitment to respect art. 30quinquies, second paragraph (no outsourcing of the suspended work; see lk-24c097ce-f8f5-459b-89f9-4ef67ae4ddd2).","evidenceIds":["e3","e4","e5"]},{"text":"A written notice to the worker states the same particulars, except the list of workers or sections.","evidenceIds":["e6"]},{"text":"A new notice is needed each time the employer increases the number of days of unemployment or moves from partial work to full suspension (§ 5).","evidenceIds":["e8"]}],"exceptions":[{"text":"Joint committee 124 (construction) has its own regime under § 1, the royal decree of 30 July 2010. Its form and terms of notice apply instead: a full suspension at the latest four working days ahead, partial work at least seven days ahead (lk-742b6ea0-c85c-451b-a551-3b5b56f56587 and lk-a6280b58-3113-428d-9920-2a4757b43f3b).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"At least seven days ahead. The day of posting, or the day of the written notice, does not count.","evidenceIds":["e2","e6"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","The notice to the RVA is in lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, the information of the works council in lk-17c166dd-a6bf-4232-8c42-6e737ce5b625 and the wage due when the formalities are not followed in lk-8895be53-4699-43b6-9686-02015e813900.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the notice to the workers.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e9"],"note":"Art. 51bis: a suspension under art. 51 is possible only after all full compensatory rest days due have been granted (target record)."},{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the notice to the workers."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e7"],"note":"Latest marker on the quoted parts: point 4° of the notice (Act of 15 January 2018). The other particulars apply from 1 October 2011 or earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3

- inputSha256: `8e4f374a66a336243c5d36d50654f38afee067f9ca421447a9d845723bd4a060`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-721501c151b1ae1bc1e0eba2 (context), rva-infoblad-e21-construction-economic/p-542663dd427f5ca786dac4aa (cited), rva-infoblad-e21-construction-economic/p-952318851cef910f43b921f3 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3","kind":"financial","title":"Act of 3 July 1978 art. 51 § 7, second paragraph: normal wage for the period beyond the legal or notified duration of an economic suspension (PC 124 limits in the royal decree of 30 July 2010; RVA E21 example marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"Wordt de toegelaten maximumduur overschreden, dan moet u het normale loon betalen voor de daarna gelegen werkloosheidsdagen."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"Dat is ook het geval als u de werkloosheid laat voortduren tot na de einddatum die u hebt meegedeeld, zelfs indien de toegelaten maximumduur nog niet bereikt is."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"U voert een volledige schorsing in voor 4 weken. Indien u de werkloosheid laat voortduren, moet u loon betalen vanaf de vijfde week."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1) applying an economic suspension or partial-work regime for manual workers under art. 51 of the Act.","evidenceIds":["e10","e4"]},"action":{"text":"Must pay the worker the normal wage for the period that exceeds the duration limits set by or under art. 51 § 1, § 2, first paragraph, and § 3, first paragraph, or notified by the employer (art. 51 § 7, second paragraph), within the limit of art. 56 (see the conditions). E21 states the same for the maximum duration and the communicated end date.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"PC 124 limits set under art. 51 § 1 by the royal decree of 30 July 2010 (in force 3 September 2010): full suspension at most four weeks (art. 3); a partial-work regime of fewer than three working days a week or less than one work week in two at most three months (art. 4, first paragraph), or at most four weeks where the working week of such a regime has fewer than two working days (art. 4, third paragraph).","evidenceIds":["e6","e7","e8","e11"]},{"text":"A partial-work regime of at least three working days a week or one work week in two has no maximum; the employer sets its duration in the notice (art. 4, fourth paragraph), so the notified duration is the limit for this rule.","evidenceIds":["e9","e5"]},{"text":"Within the period beyond the limits the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e13","e12","e14","e15","e16"]}],"timing":[{"text":"Guidance example (E21): after a notified four-week full suspension, wage is due from the fifth week if the unemployment continues.","evidenceIds":["e3"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding texts read: art. 51 § 7 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026) and arts. 1, 3, 4 and 6 of the royal decree of 30 July 2010. The normal wage for § 7, second paragraph, follows the general rule of art. 56; no separate definition by the King for this paragraph was found. The mandatory full work week after a maximum (arts. 3 and 4, second paragraphs) is recorded in lk-8635ea07-6f3a-409a-822e-9314a02154ac and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771.","Change of 2026-12-16: art. 51, § 7, second paragraph, of the Act and arts. 3 and 4 of the royal decree of 30 July 2010 lead; the leaflet's example is guidance.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e11"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The parts of art. 51 of the Employment Contracts Act of 3 July 1978 quoted here have no later marker. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8895be53-4699-43b6-9686-02015e813900

- inputSha256: `9411265a49f3bdcdbf5eb36aedcc01277d65c5457577d2090f39bd467a7cad5a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8895be53-4699-43b6-9686-02015e813900","kind":"financial","title":"Employment Contracts Act art. 51, § 7, first paragraph: an employer that does not follow the notice formalities for an economic suspension of manual workers pays the normal wage during a period of seven days from the first day of actual suspension, for the days of ordinary activity in it (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst;"}],"actor":{"text":"Employer that does not follow the provisions of §§ 1, 2 and 5 on the formalities of notice of an economic suspension or partial work.","evidenceIds":["e1"]},"action":{"text":"Pays the manual worker the normal wage during a period of seven days from the first day of actual suspension of the contract.","evidenceIds":["e1"]},"conditions":[{"text":"Within that period the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e4","e3","e5","e6","e7"]}],"exceptions":[{"text":"Where the monthly communication of § 3quater is also missing or late, the fourth paragraph of § 7 applies, with a longer wage duty (lk-10bfa891-38fc-45d1-8197-ad9b8544843e).","evidenceIds":["e8"]}],"quantities":[{"text":"Normal wage during a period of seven days, for the days of ordinary activity in it.","evidenceIds":["e1","e3"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked.","The application to joint committee 124, with the RVA practice on regularising a late communication, is in lk-ecca8dbe-f091-47f9-ab08-c772da9457b6.","No separate definition by the King of the normal wage for this paragraph was found.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the wage due when the notice formalities are not followed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e2"],"note":"Latest marker on the notice formalities that this sanction protects in their electronic form (Act of 4 July 2011, art. 7). The sanction itself carries no marker and is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the wage due when the notice formalities are not followed."}]}
```

## lk-9e084cd6-adbe-47bd-971f-faa71e0311ae

- inputSha256: `7cca6a4f5b805c4685c9f5533c64e4cdff41f8b6babbde972bdc59f18bcb2b68`
- dependencyDigests: `{}`
- passages: normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-7efe7040072c97d8690e0a87 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-3f335ebb50353caef4f52e16 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e084cd6-adbe-47bd-971f-faa71e0311ae","kind":"financial","title":"Royal decree of 3 May 1999 (economic unemployment): \"normal wage\" under art. 51, § 7, third and fourth paragraphs, Employment Contracts Act — a period of 7 days full, then capped (after a combined failure a second period of 7 days full first)","actor":{"text":"Employer of a manual worker whose contract is suspended for lack of work for economic reasons (art. 51 of the Employment Contracts Act) and that owes the \"normal wage\" as a sanction under art. 51, § 7, third paragraph (it did not make, or made late, the monthly first-day communication to the RVA of § 3quater) or fourth paragraph (it also failed the notice formalities). Not a wage owed on every economic-unemployment day.","evidenceIds":["e1","e4","e9","e10","e12"]},"action":{"text":"For those paragraphs, \"normal wage\" means: for seven days from the first day of actual suspension under art. 51, the art. 56 normal wage; thereafter, for the days of actual suspension, the art. 56 normal wage capped at the unemployment-benefit wage ceiling.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days of actual suspension under art. 51 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 51, § 7, third paragraph): the employer did not comply with § 3quater, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension in each calendar month; the Act then makes the normal wage owed for the days actually suspended, and leaves its definition to the King (this decree, art. 1).","evidenceIds":["e9","e10","e1"]},{"text":"Late compliance: if the employer makes the § 3quater communication late, the obligation to pay the wage covers only the period before the communication (art. 51, § 7, third paragraph; the fourth paragraph has the same limit).","evidenceIds":["e11"]},{"text":"Under art. 56, to which the decree refers, the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e19","e18","e20","e21","e22"]}],"exceptions":[{"text":"No § 3quater communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 50, third paragraph, was already made in that calendar month.","evidenceIds":["e14"]},{"text":"Combined failure (art. 51, § 7, fourth paragraph): an employer that failed both the notice formalities of §§ 1, 2 and 5 (first paragraph) and § 3quater (third paragraph) owes seven days of normal wage and, afterwards, a normal wage whose amount the King sets. Art. 2 of this decree sets that scale: art. 56 normal wage for seven days, again for the next seven days of actual suspension, and only then capped at the unemployment-benefit wage ceiling. Art. 1 also names the fourth paragraph; reading art. 2 as the specific scale for the combined failure is ours.","evidenceIds":["e12","e13","e7","e8"]}],"timing":[{"text":"In force on 1 October 1999 (art. 3); the preamble cites art. 51, § 7, third and fourth paragraphs, inserted by the Act of 26 March 1999, and the urgency of informing employers and workers. The consolidated Act gives those paragraphs an entry into force of 1 January 1999.","evidenceIds":["e4","e5","e6","e15"]}],"quantities":[{"text":"Failure of the monthly communication alone (art. 1): a period of seven days at full art. 56 normal wage, then capped at the unemployment-benefit wage ceiling (amount not stated).","evidenceIds":["e2","e3"]},{"text":"Failure of both the notice formalities and the monthly communication (art. 2): two successive periods of seven days at full art. 56 normal wage, then capped at the same ceiling.","evidenceIds":["e7","e8","e17"]},{"text":"Guidance only, not law: RVA sheet T66 gives the wage ceiling for unemployment benefits as EUR 3,571.18 a month, indexed on 1 September 2026.","evidenceIds":["e23"]}],"limitations":["Research package rq-2fe8b20383e7285dc34b192cae0a27f9; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012341, Gazette 23 June 1999), a generally binding royal decree. Arts. 2 and 3 (e6-e8) are context passages outside the package.","Art. 51, § 3quater and § 7 were read in the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978): the sanction paragraphs still carry the 1999 wording and still refer to the King's definition of normal wage. Art. 77/4, § 6, third and fourth paragraphs, applies the normal wage as determined by the King for art. 51, § 7, third paragraph, to white-collar employees (record lk-e723b887). The archived Justel text of this decree lists no amendments. The day and window of the § 3quater communication are set by the royal decree of 14 November 2011, art. 1ter (record lk-3b38bf97).","The PC 124 royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) implements art. 51, § 1 (notice, durations, notice contents) and contains no normal-wage rule, so it does not displace art. 51, § 7 or this decree for construction manual workers. For the current unemployment-benefit wage ceiling only RVA guidance is archived; the legal source of the amount was not read and stays UNKNOWN. Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor now states the art. 51, § 7, third and fourth paragraph triggers, conditions add the § 3quater duty and the late-communication limit, an exception adds the same-month exemption, and art. 2 is placed as the scale for the combined failure (e9 to e15 from the archived Act); the 'not verified' and PC 124 limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"derde en vierde lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat"},{"id":"e6","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Art. 3. Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e7","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e8","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"},{"id":"e17","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."},{"id":"e23","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e16","e6"],"note":"Latest start of the parts: art. 51 of the Act of 3 July 1978 has the wording used here from 1 October 2012 (Act of 22 June 2012, art. 12). The definition of normal wage in the royal decree of 3 May 1999 applies from 1 October 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f951b8b-0e76-472d-a2ee-a0c01df27704

- inputSha256: `e0ab953a4b517a3ee4239d6ccc392c64e6f4ce70fd4bdebdc0cf0587abf0cb94`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f951b8b-0e76-472d-a2ee-a0c01df27704","kind":"deadline","title":"Technical disruption: the employer notifies the RVA electronically of the date and nature of the disruption and the start of the suspension by the first working day after it, and the list of suspended manual workers within six days; late or missing notices cost the normal wage during a period of six days, for the days of ordinary activity in it (Employment Contracts Act art. 49, section 1, fourth, fifth and eighth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum en de aard van de technische stoornis;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), under the detailed rules set by the King: (1) by the first working day after the day of the disruption, the date and nature of the disruption and the date the suspension began; (2) within six days after the day of the disruption, a list with the name, first names and social-security identification number of the manual workers whose contracts are suspended (art. 49, section 1, fourth and fifth paragraphs).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Sanction: an employer that does not comply with these two communication formalities, or complies late, must pay the worker his normal wage during a period of six days that starts on the first day of unemployment (art. 49, section 1, eighth paragraph). This sanction covers only the fourth- and fifth-paragraph communications.","evidenceIds":["e5"]},{"text":"The King sets the conditions under which these electronic communications may be replaced by a registered letter to the unemployment office of the place where the undertaking is established (art. 49, section 1, tenth paragraph); see record lk-3a59ab79-4eb5-4a28-91fa-f130da600156 for art. 3 of the royal decree of 14 November 2011.","evidenceIds":["e6"]},{"text":"Within that period of six days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e20","e19","e21","e22","e23"]}],"exceptions":[{"text":"For the first month of unemployment for technical disruption, the monthly first-day communication of art. 49, section 2, may also count as the fifth-paragraph list (royal decree of 14 November 2011, art. 1, second paragraph; record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e9"]}],"timing":[{"text":"First communication at the latest on the first working day after the day of the disruption; list within six days after the day of the disruption. Both paragraphs have their wording from the Act of 4 July 2011 (in force 1 October 2011); the six-day sanction dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e1","e4","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; later amendments, if any, were not verified.","The detailed rules of the King on the content and channel of these communications beyond art. 1 and art. 3 of the royal decree of 14 November 2011 were not read for this record. Whether the six days of the list are calendar days is not stated in art. 49 and stays unknown.","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the first-working-day communication, the six-day list and their six-day wage sanction.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: the two communications of art. 49, section 1, fourth and fifth paragraphs, and their sanction (eighth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac6d166f-d453-41fe-9d81-51298c94f6c1

- inputSha256: `1fdef123b0ac61156851cc1238a30a4c27638a7704c9d5811930941eeb89c497`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (cited), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac6d166f-d453-41fe-9d81-51298c94f6c1","kind":"deadline","title":"Employment Contracts Act art. 125: the employer of a student sends a copy of the student contract and of the receipt for the work rules to the designated official within seven days after the start of performance, unless the prescribed data were declared to social security","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :\n1° een aanduiding van de hoedanigheid van student;"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"3° de datum van het einde van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."}],"actor":{"text":"Employer of a student under a student contract (title VII of the Act).","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract, with a copy of the receipt for the work rules signed by the student, to the official designated by the King.","evidenceIds":["e1"]},"conditions":[{"text":"The King may set special arrangements for sending the copy, on the advice of the joint committee.","evidenceIds":["e3"]}],"exceptions":[{"text":"Exempt is the employer that communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the institution that collects the social security contributions. For students the royal decree of 5 November 2002 (Dimona), art. 7, adds to the general data: the capacity of student, the address of the place of work if it differs from the registered office, the end date of the contract and the hours planned per quarter.","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"Within seven days after the start of the performance of the contract, not after its signature.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","The data of arts. 4 to 6 of the royal decree of 5 November 2002, which the student declaration also needs, are not described here.","The consequences of a missing or incomplete student contract are in lk-3da30e99-69ab-4ba0-8671-9585238db164.","Split on 29 December 2026 from lk-de593022-dac8-4286-97ca-44c8d7b64efb; this record states only the duty to send copies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-10-01","evidenceIds":["e2"],"note":"Start of the exemption (Act of 21 February 2002, art. 2). The duty to send the copies applies from 1 May 1995. The archived student data of the Dimona decree have later start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","evidenceIds":["e1"],"note":"Atomic successor: the duty to send copies."}]}
```

## lk-ba24d63a-5242-4074-b806-cb85ac453593

- inputSha256: `edef0c44531ce39b30410ccd17b3238300b63a43cf1b6d545838379e395bb3b8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba24d63a-5242-4074-b806-cb85ac453593","kind":"financial","title":"Employment Contracts Act art. 51, § 7, second paragraph: an employer that exceeds the legal or notified duration of an economic suspension of manual workers pays the normal wage for the period beyond it, for the days of ordinary activity in it (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer that does not respect the limits on the duration of full suspension or partial work set by or under § 1, § 2, first paragraph, and § 3, first paragraph, or notified by the employer itself.","evidenceIds":["e1"]},"action":{"text":"Pays the manual worker the normal wage during the period that goes beyond these limits.","evidenceIds":["e1"]},"conditions":[{"text":"Within that period the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e3","e2","e4","e5","e6"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked.","The limits of the default regime are in lk-2b5fd4dc-729d-41df-b29a-333d9b54798d; the application to joint committee 124 is in lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3.","No separate definition by the King of the normal wage for this paragraph was found.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the wage due when the duration limits are exceeded.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-07-25","evidenceIds":["e2"],"note":"Start of the quoted wording of art. 56, the latest dated part. The sanction itself carries no marker and is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the wage due when the duration limits are exceeded."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-46c576217fa5677f118497c6 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.8. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 27, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de arbeidsgeschikte werknemer, die forfaitair wordt betaald, die de arbeid niet kan beginnen of de arbeid, waaraan hij bezig was, niet kan voortzetten, om een reden die onafhankelijk is van zijn wil.
```

### employment-contracts-act-1978-recopy-2026-12 p-1c972e5af98b8af4c7ce8661 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.9. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 31, § 2, eerste en tweede lid, moet de huisarbeider, bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht :
1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :
2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen. Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken. Wordt het getuigschrift na de voorgeschreven termijn overgelegd, dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-9d3c9032c2c633a8e3b973d3 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.10.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 In afwijking van artikel 56, heeft de huisarbeider die niet forfaitair betaald wordt, gedurende de periodes en de verloven die in de bepalingen van de artikelen 51, 52, 54 en 55 vastgesteld zijn, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve indien de uitvoering van de arbeidsovereenkomst al geschorst is of indien de werknemer op een ander loon recht heeft.
Het loon wordt berekend overeenkomstig de wetgeving inzake de feestdagen.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 63, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73.§ 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1° voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
§ 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, § 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### incapacity-return-to-work-act-2025-12-19 p-f010ae2b81cece2aed969ff9 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
Afdeling 5. - Gewaarborgd loon - neutralisatie
```

### incapacity-return-to-work-act-2025-12-19 p-77ef0f9480dc152ee49523b6 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-d82f105ea780fdf6e9f32c62 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-8ee9ab378bd83844d113fcc7 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
HOOFDSTUK 2. - Wijziging van het Sociaal Strafwetboek
```

### incapacity-return-to-work-act-2025-12-19 p-92c7e7c522d99bf1941b0b62 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 43. In artikel 127, eerste lid, van het Sociaal Strafwetboek worden de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126 en 128 tot 133" vervangen door de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126, 127/1 en 128 tot 133".
```

### employment-contracts-act-1978-recopy-2026-12 p-04f6c8284be252cc71db278d (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 49.[2 § 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de beëindiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1° de datum en de aard van de technische stoornis;
2° de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 § 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, § 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van § 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-ba24d63a-5242-4074-b806-cb85ac453593)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-145d86fa06a41355bf2f0453 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-5e90c29e78d79bc7187961fe (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978-recopy-2026-12 p-93a6aa025365ae55f007b75f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-4e5463d1eae91163b8291f2c (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-ba24d63a-5242-4074-b806-cb85ac453593)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf9fc511be76eb0ee0e5b67f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-ba24d63a-5242-4074-b806-cb85ac453593)

```text
Art. 56.Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55) heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>
(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.) <W 1993-06-10/32, art. 14, 029; Inwerkingtreding : 10-07-1993>
Het normale loon wordt berekend volgens de wetgeving op de feestdagen.
De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen.
----------
(1)<W 2018-09-06/12, art. 3/1, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-3019e10605dd5c7789217332 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-ba24d63a-5242-4074-b806-cb85ac453593)

```text
Art. 57.In de bedrijfstakken waar een fonds voor bestaanszekerheid bestaat, is de werkgever geheel of gedeeltelijk ontslagen van de verplichtingen betreffende het behoud van het loon, (zoals bepaald bij [2 of krachtens]2 de artikelen 27, [1 ...]1 30, [2 30ter, 30sexies]2, 49 tot 52, 54 en 55), voor zover bij een collectieve arbeidsovereenkomst, door de Koning algemeen verbindend verklaard, het Fonds voor bestaanszekerheid met die verplichting wordt belast. <W 2004-07-09/30, art. 295, 058; Inwerkingtreding : 25-07-2004>
----------
(1)<W 2013-12-26/08, art. 31, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 11, 104; Inwerkingtreding : 10-11-2022>
HOOFDSTUK III. - Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 32, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (cited by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-ba24d63a-5242-4074-b806-cb85ac453593)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3, lk-8895be53-4699-43b6-9686-02015e813900, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-ba24d63a-5242-4074-b806-cb85ac453593; excerpt; retrieve the complete passage with source.passages)

```text
[6 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, ind
[... 1024 characters]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (cited by lk-7aaea6ad-78d3-4678-88df-405fd7fc3b96, lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### rva-infoblad-e21-construction-economic p-721501c151b1ae1bc1e0eba2 (context by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Welke arbeidsregeling kunt u invoeren?
Naargelang het werkgebrek, kunt u:
ofwel een regeling van volledige schorsing van de arbeidsovereenkomst invoeren gedurende maximum 4 weken;
ofwel een regeling van gedeeltelijke arbeid invoeren gedurende:
maximum 3 maanden, indien u minder dan 3 arbeidsdagen per week voorziet of minder dan één arbeidsweek op twee (in de elektronische mededeling wordt dit 'grote' schorsing genoemd);
langer, indien u meer arbeidsdagen voorziet (in de elektronische mededeling wordt dit 'kleine' schorsing genoemd). In dit geval voorziet de reglementering geen maximumduur, maar de regeling kan echter niet worden ingevoerd voor onbepaalde duur. Er moet steeds een einddatum worden vermeld met een maximum van 12 maanden.
```

### rva-infoblad-e21-construction-economic p-542663dd427f5ca786dac4aa (cited by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Wat als de maximumduur van een regeling bereikt is?
Als de toegelaten maximumduur van 4 weken of van 3 maanden is bereikt zal er slechts een nieuwe regeling van 'economische werkloosheid' kunnen worden ingevoerd na een werkhervatting van een volledige week (bv. van woensdag tot en met de volgende dinsdag).
Wordt de toegelaten maximumduur overschreden, dan moet u het normale loon betalen voor de daarna gelegen werkloosheidsdagen.
Voorbeeld:
U voert een volledige schorsing in voor 4 weken. Indien u de werkloosheid laat voortduren, moet u loon betalen vanaf de vijfde week.
Dat is ook het geval als u de werkloosheid laat voortduren tot na de einddatum die u hebt meegedeeld, zelfs indien de toegelaten maximumduur nog niet bereikt is.
Regelingen
Modaliteiten
Maximumduur (+ verplichte werkweek)
Volledige schorsing
0 arbeidsdagen
4 weken (28 kalenderdagen) + verplichte werkweek
Gedeeltelijke arbeid
Grote schorsing
< 3 arbeidsdagen / week of
< 1 arbeidsweek/2 weken
(minstens 2 arbeidsdagen)
3 maanden + verplichte werkweek
Gedeeltelijke arbeid
Kleine schorsing
```

### rva-infoblad-e21-construction-economic p-952318851cef910f43b921f3 (context by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
≥ 3 arbeidsdagen / week
of
≥ 1 arbeidsweek/2 weken
12 maanden (RVA)
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-7efe7040072c97d8690e0a87 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 51, § 7, derde en vierde lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-3f335ebb50353caef4f52e16 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel Link kopiëren
Beeld van de officiële publicatie
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-7797da723d6d5eb727650178 (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
[3 20° de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (cited by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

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

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (cited by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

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

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

