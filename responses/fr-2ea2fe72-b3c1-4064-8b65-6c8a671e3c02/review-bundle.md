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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 }
]
```

## lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03

- inputSha256: `68ba7fca82a51bb27778e1f41b1e37360a8a1b2f3a4ce3aea132888720d02383`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03","kind":"financial","title":"Technical disruption in the undertaking suspends a manual worker's contract; the worker keeps the normal wage for seven days from the date of the disruption, the day interrupted and paid under art. 27 counting as the first, and loses it by refusing suitable replacement work (Employment Contracts Act art. 49, section 1, first to third paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Nochtans is die weigering op zichzelf geen dringende reden"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e13","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"moet eveneens worden verdaagd zolang"}],"actor":{"text":"Employer of a manual worker whose contract is suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"The performance of the contract is suspended in case of a technical disruption in the undertaking; for a period of seven days from the date of the disruption the worker keeps the right to the normal wage (art. 49, section 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e6","e7","e8","e13"]},{"text":"Art. 51bis (cumulative): a suspension under art. 49 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e14"]}],"exceptions":[{"text":"The worker loses the seven days' wage if he refuses any replacement work that matches his physical and intellectual abilities and is compatible with his professional qualification; that refusal is not in itself an urgent reason justifying termination of the contract (art. 49, section 1, third paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The seven days run from the date of the technical disruption; the working day interrupted by the disruption and paid to the worker under art. 27 counts as the first of the seven days (art. 49, section 1, second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","These paragraphs carry no amendment footnote in the consolidation (the section number '1' was added by the Act of 22 June 2012, in force 1 October 2012); their original entry into force was not read. Art. 49 does not say whether the seven days are calendar days or working days; that stays unknown here.","The notices to the RVA and their six-day wage sanction (record lk-9f951b8b-0e76-472d-a2ee-a0c01df27704), the director's refusal of recognition (lk-7823248d-f82c-451b-a357-277e5dd9182c), the works-council information (lk-3c3205df-d0b1-4d97-a559-66fc9e84750b) and the monthly first-day notice of section 2 (lk-5773e314-e4ff-483e-a247-4d7e4060ecfb; its sanction lk-fc92807d-2576-445a-a9fe-c919678c198a) are separate records. Sector agreements of PC 124 on technical disruption, if any, were not read.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the suspension and the seven days' normal wage with the art. 27 first day and the replacement-work exception.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: suspension and seven days' normal wage under art. 49, section 1, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 49 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 51bis, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-743f70c5-4d32-4360-8d6f-678420f71758

- inputSha256: `4df3d12aad7fcb8976fa8aa036d78a8a62b8c6219a56cd839e2fddb34cbf884c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context), employment-contracts-act-1978-recopy-2026-12/p-1087d9b13835873bdda46fce (cited), employment-contracts-act-1978-recopy-2026-12/p-67b075ce9ed54cdccace3661 (context), annual-holidays-royal-decree-1967/p-2f0e0d908d8fa23046b9e859 (context), annual-holidays-royal-decree-1967/p-8ab884bc9d2aba340bc2ff02 (cited), annual-holidays-royal-decree-1967/p-9e6e9490249a872a6830db26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-743f70c5-4d32-4360-8d6f-678420f71758","kind":"obligation","title":"Illness during annual holidays: always a medical certificate; normal pay for those days; overlapping holiday days kept; request only to take them from the end of the incapacity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"Mogen niet als jaarlijkse vakantiedagen worden aangerekend"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Employee who falls ill or has an accident during annual holidays.","evidenceIds":["e1"]},"action":{"text":"Must immediately report the stay address if not at home and always submit a medical certificate (in case of force majeure within a reasonable time); gets normal (guaranteed) pay from the employer under arts. 52, 70, 71 and 112 for the overlapping days. A worker who wishes to use the right to keep the holiday days as from the end of the incapacity tells the employer so at the latest when submitting the certificate. That request is without prejudice to the right, under the royal decree of 30 March 1967, to keep the holiday days that coincide with the incapacity; keeping those days does not depend on the request.","evidenceIds":["e1","e2","e3","e6","e7","e4","e8","e9","e10","e11"]},"timing":[{"text":"In force 1 January 2024.","evidenceIds":["e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Holiday-day recovery modalities are in the royal decree of 30 March 1967, archived as annual-holidays-royal-decree-1967 (Justel consolidated text updated to 18 October 2023, so later amendments are not shown); see the follow-up below.","No executable rule; empty collections do not imply absence.","Follow-up 2026-12-09: the royal decree of 30 March 1967 is archived as annual-holidays-royal-decree-1967 and arts. 16, 64, 66 and 68 were read. It confirms the claim as far as it goes: art. 68, 2°, a) (p-8ab884bc9d2aba340bc2ff02) forbids counting as annual holiday days the days of interruption of work in the cases of art. 16, 1° to 4° (2° is accident or illness other than an accident at work or occupational disease), without the proviso 'tenzij deze oorzaak zich voordoet tijdens de vakantie' that 2°, b) keeps for other causes; art. 66, b) (p-dfcfd92d92c59867cd9450c0) lets a worker who cannot take holidays for those causes keep the days until twenty-four months after the end of the holiday year concerned, and art. 64, 1°/1 (p-1a6b6819cf7134e8e15dd991) requires them to be taken within those twenty-four months. The decree says nothing on the medical certificate, the stay address, the pay for the overlapping days or the request to keep the days; those rest on the Act only. The Justel notes give 1 January 2023 as the entry into force of the amending royal decree of 8 February 2023 (arts. 6 and 8), while this proposition dates the provision from 1 January 2024.","Follow-up 2026-12-09 (dates reconciled): the royal decree of 8 February 2023 is archived as holiday-royal-decree-2023-02-08; its art. 9 (p-c7b4c5d1b66217eff4bef0f5) says it takes effect on 1 January 2023 and applies for the first time to holiday year 2024 (holiday service year 2023), so the Justel date of 1 January 2023 and this proposition's 2024 do not conflict.","LR5 improvement 2026-12-11: action and title reworded. Art. 31/2, third paragraph, asks for a request only from the worker who wishes to use the right to keep the holiday days 'vanaf het einde van de periode van arbeidsongeschiktheid', and adds that this is 'onverminderd' the right to keep the coinciding days under the royal decree of 30 March 1967 (art. 68, 2°, a) excludes illness days from being counted as holiday days, without the proviso for causes arising during the holiday). The earlier wording made keeping the overlapping days depend on the request, which the text does not say. What the request means in practice (taking the kept days right after the incapacity rather than later) and what follows if it is not made are not stated in the Act and remain unknown. The stay address and force-majeure term are now quoted (e6, e7).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31/2, Art. 68. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6

- inputSha256: `3b8a6063a29e4c11b8ba0ffad101c00ccd4901a3edd631b7bd03df2063e4658e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4268776a0b7d2cda02d18ffb (context), employment-contracts-act-1978-recopy-2026-12/p-f6255ff970977f66c0035665 (cited), employment-contracts-act-1978-recopy-2026-12/p-805e876fec3f6e43a7831abc (context), employment-contracts-act-1978-recopy-2026-12/p-9556bb223f2439fb11eb6809 (context), employment-contracts-act-1978-recopy-2026-12/p-b091b82d3c22b405e2ab8986 (cited), employment-contracts-act-1978-recopy-2026-12/p-05ceb0ba7b268d0658a7f157 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6","kind":"deadline","title":"Commercial representatives: commission on territory deals and payment within thirty days after the end of the contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f6255ff970977f66c0035665","quote":"heeft tijdens de uitvoering van zijn overeenkomst recht op commissieloon voor de zaken die de werkgever zonder de tussenkomst van de handelsvertegenwoordiger met die cliënteel of in die sector sluit."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f6255ff970977f66c0035665","quote":"voor zover de order tijdens de uitvoering van de overeenkomst is doorgegeven."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst."}],"actor":{"text":"Employer of a commercial representative.","evidenceIds":["e1","e3"]},"action":{"text":"Pays commission on deals in an exclusive clientele or sector, and pays all commission on accepted orders within thirty days after the contract ends.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A representative who alone must visit a contractual clientele or sector earns commission on deals the employer concludes there without them, and on deals concluded during suspension or after the end if the order was passed during the contract.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 30 days after the end of the contract for accepted orders; within 30 days of acceptance for art. 91 and 93 second paragraph commission; by the end of the 4th and 7th month after the end for arts. 92 and 94.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 93 and 99. Articles 91, 92 and 94 were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns commission owed to employed commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Arts. 91, 92 and 94 were also read; they define the commissions whose payment dates art. 99 sets and change no claim. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7

- inputSha256: `399add338ae6687ca3c5bc469ef7d78d356a13a5b98186d6cebd545f7e0dd217`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (context), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (cited), employment-contracts-act-1978-recopy-2026-12/p-796512384cb6d4613548a38e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","kind":"prohibition","title":"Economic suspension of a white-collar employee waits until all full catch-up rest days are granted and average weekly working time is respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying article 77/4.","evidenceIds":["e1"]},"action":{"text":"May not suspend under art. 77/4 until the employee has been granted all the full days of catch-up rest to which he is entitled under arts. 16 and 26bis of the Labour Act of 16 March 1971, arts. 7, § 3, and 8, § 3, of the Act of 14 December 2000 on certain aspects of working-time organisation in the public sector, and arts. 11 and 12 of the Act of 4 January 1974 on public holidays (§ 1).","evidenceIds":["e1","e4"]},"conditions":[{"text":"Where working time is organised under art. 20bis of the Labour Act, the suspension must also be postponed as long as the employee's work exceeds the average weekly working time over the period preceding the suspension (§ 2, first paragraph).","evidenceIds":["e2"]}],"exceptions":[{"text":"To respect that average weekly working time, the employer may grant full rest days (§ 2, second paragraph); this is a way to reach the average, not a waiver of § 1 or § 2.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012; no later amendment marker in the archived consolidated text (updated to 15 June 2026).","evidenceIds":["e5"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/5. Relevant to Flie's working-time balance only as follows: owed full days of catch-up rest under the provisions listed in § 1 postpone the scheme, and, where art. 20bis of the Labour Act applies, so do hours above the average weekly working time over the period before the suspension. Art. 77/5 does not name partial-day balances or overtime outside these provisions, so it does not support a rule that any positive balance blocks the scheme. The cross-referenced provisions of the Labour Act, the public-sector working-time Act of 14 December 2000 and the Public Holidays Act were not re-read for this proposition; whether the public-sector Act can apply to a private construction employer was not examined.","Applicable collective agreements were not read. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: The action now quotes the full § 1 enumeration, § 2 is a condition limited to working time under art. 20bis, the limitation was narrowed, timing added, and the kind changed from exception to prohibition (no suspension before the conditions are met).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e5"],"note":"Art. 77/5 of the Act of 3 July 1978 was inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6

- inputSha256: `e0ca4e7fc6bb4bb2351d5e7d12b74d05af5a61aa4aa24f95207052e3daca86a9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (context), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (cited), employment-contracts-act-1978-recopy-2026-12/p-7b656d153812999af27e693d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6","kind":"definition","title":"Profit-sharing distributions under the Act of 22 May 2001 are not wage for this Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"Voor de toepassing van deze wet, moeten niet als loon worden beschouwd"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001","id":"e2"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers","id":"e3"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"Employers granting employee participation or profit premiums under the Act of 22 May 2001.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Such distributions in cash, shares or participation certificates are not wage for the application of this Act.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Payroll treatment for social security/tax is outside this text.","No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because what counts as wage under the Act is part of the employment and payroll scope of that entry, as for the other propositions on this Act.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e4"],"note":"Employment Contracts Act, art. 2bis: the present reference to the Act of 22 May 2001 carries marker 1 (Act of 14 December 2018, art. 11), in force 1 January 2018. The article itself was inserted on 29 December 2001 with an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656

- inputSha256: `c8247aa3b8c4b2514f663ccf9993346905d0dc16c72c13c7153ce0c057ed3203`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-073d930445fa86485088a8b6 (context), employment-contracts-act-1978-recopy-2026-12/p-880d60e6da85666f993b73bc (cited), employment-contracts-act-1978-recopy-2026-12/p-95ac24c23c088a882c0857e6 (context), employment-contracts-act-1978-recopy-2026-12/p-c3e42d134d7449ee95278209 (cited), employment-contracts-act-1978-recopy-2026-12/p-3b2c27f465d45fcbf5607b27 (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656","kind":"definition","title":"Commercial representative status applies only to permanent representatives; commission due on every accepted order","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-880d60e6da85666f993b73bc","quote":"Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-880d60e6da85666f993b73bc","quote":"niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cliëntele."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c3e42d134d7449ee95278209","quote":"Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c3e42d134d7449ee95278209","quote":"Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a commercial representative (handelsvertegenwoordiger).","evidenceIds":["e1","e3"]},"action":{"text":"Owes commission for every order it accepts, even if not executed, unless non-execution is the representative's fault.","evidenceIds":["e3"]},"conditions":[{"text":"The representative title applies only to a representative hired to exercise that profession permanently; an employee who occasionally visits customers alongside internal work gets only the art. 90 commission right.","evidenceIds":["e1","e2"]},{"text":"An order is presumed accepted unless the employer refuses or reserves it in writing within the contractual term or, if none, one month from transmission.","evidenceIds":["e4"]}],"timing":[{"text":"Default acceptance term: one month from transmission of the order.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 88 and 90. Of limited relevance to construction field service; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns commission owed to employed commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 88, Art. 90."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e

- inputSha256: `ff67d83ff2d0eb247dac05a315377556d3bc985fbd6e6c1f41e7a4ae96b58f1a`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","kind":"obligation","title":"Economic unemployment of manual workers, default regime of art. 51 § 2 where no sector royal decree under § 1 exists (not PC 124): notice by posting or individual writing at least seven days ahead, same-day electronic notice to RVA/ONEM, limits of four weeks full or three months partial","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan "},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn;"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e17","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e18","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e19","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e20","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e21","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden."},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst"},{"id":"e26","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>"}],"actor":{"text":"Employer suspending manual workers' contracts for economic lack of work where no royal decree under § 1 regulates its sector (the default regime of § 2).","evidenceIds":["e1","e15"]},"action":{"text":"May fully suspend for at most four weeks or introduce partial work; must notify by posting in the premises or individual writing at least seven days ahead stating the number and dates of unemployment days, start and end dates and the commitment not to outsource, and in a posting also either the workers concerned or the section(s) of the undertaking where work is suspended; must send the same-day electronic notice to RVA/ONEM with the economic reasons, inform the works council or union delegation the same day, and report the first day of actual suspension each month.","evidenceIds":["e1","e3","e4","e5","e7","e9","e11","e12","e25"]},"conditions":[{"text":"After four weeks of full suspension or three months of partial work (under three days a week or under one week in two), a full working week must be restored before a new suspension. Partial work of at least three days a week or one week in two may last longer than three months; partial work of less than one week in two needs at least two working days in the week worked, failing which its duration follows the four-week rule for full suspension (§ 3).","evidenceIds":["e1","e2","e6","e22","e23"]}],"exceptions":[{"text":"Non-compliance with notice formalities: seven days' normal pay from the first day of suspension; missing monthly notice: normal pay for suspended days (only before the notice if late).","evidenceIds":["e8","e10"]},{"text":"A later paragraph of § 7 adds, for an employer that does not follow 'the provisions of the first and third paragraphs', besides the seven days' normal pay, a normal wage of an amount set by the King for the suspended days of the following period; exceeding the maximum duration of the suspension or partial work costs normal pay for the period beyond the limits.","evidenceIds":["e13","e14"]},{"text":"Where a royal decree under § 1 regulates the sector, its notice form, notice terms and durations apply instead of § 2. For PC 124 (construction) the royal decree of 30 July 2010 does so: notice by posting when all manual workers of the company or of a site are suspended collectively, otherwise by a written notice handed to each worker; full suspension notified at the latest four working days ahead so that it can start on the fifth day; partial work notified at least seven days ahead, day of posting not included; no maximum duration for partial work of at least three days a week or one week in two. The same-day electronic notice to RVA/ONEM also applies under a § 1 regime (§ 1, third paragraph).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"The monthly notice of the first day of actual suspension is not required when a notice for the worker concerned was already made in the same calendar month under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph).","evidenceIds":["e26"]}],"timing":[{"text":"Notice at least seven days ahead, day of posting not included; RVA notice the same day; monthly first-day notice immediately.","evidenceIds":["e3","e4","e5","e7"]}],"quantities":[{"text":"4 weeks full; 3 months partial; 7 days notice.","evidenceIds":["e1","e3","e6"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","The PC 124 royal decree of 30 July 2010 under § 1 (pc124-economic-unemployment-royal-decree-2010, in force 3 September 2010) is recorded in lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice terms), lk-a6280b58-3113-428d-9920-2a4757b43f3b (form of notice), lk-8635ea07-6f3a-409a-822e-9314a02154ac (four weeks full) and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771 (partial-work durations); this record only names that derogation. Decrees for other joint committees were not read. BC42 in the construction plan concerns this regime. Flie may prepare the posting text and planning view but must not file with RVA.","No executable rule; empty collections do not imply absence.","Which paragraphs 'the first and third paragraphs' in the later paragraph of § 7 (wage set by the King after the first seven days) refers to is not clear from the consolidated text, and the royal decree setting that wage was not read for this record.","LR5 improvement 2026-12-10: § 2 applies only \"bij ontstentenis van de bij § 1 getroffen regeling\" (e15), and the archived PC 124 royal decree of 30 July 2010 sets four working days for a full suspension; the title and actor therefore state the default regime, and an exception records the § 1 derogation with the PC 124 terms (e16-e21). Art. 51bis is linked with DEPENDS_ON (e24).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from pc124-economic-unemployment-royal-decree-2010 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e24"],"note":"Art. 51bis: a suspension under art. 51 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e27"],"note":"Latest start among the parts the record uses: the change to art. 51 of the Employment Contracts Act by the Act of 15 January 2018 (art. 9), in force 15 February 2018. The other parts, including the PC 124 decree of 2010, are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7

- inputSha256: `4f3514dd1df1c46a93ffc8a702a4349d01cba8a9293c30c9c1ecab219fac7abf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (cited), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7","kind":"financial","title":"Short-contract white-collar employee: seven days' wage after a work accident, commuting accident or occupational disease","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a white-collar employee referred to in article 71.","evidenceIds":["e1"]},"action":{"text":"Pays the wage for seven days from the first day of incapacity caused by an occupational disease, work accident or commuting accident; art. 54 § 2 (insurer pays daily allowances to the employer) applies.","evidenceIds":["e1","e2"]},"timing":[{"text":"Seven days from the first day; the interrupted working day paid under art. 27 counts as the first day.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 72. Article 71 (which employees it covers) was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (interrupted working day counts as the first day). No claim text changed. Article 71 is archived in passage p-4d23906ceec946edee0900ec: it covers employees hired for a fixed term or defined job of less than three months.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept after a work accident, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e4","e5"],"note":"Safe date for art. 72 of the Employment Contracts Act read with the articles it refers to: the latest marker on art. 54, § 2, which art. 72 applies, is 1 January 2017 (the name Fedris). The rule itself is older: Justel shows only the Act of 17 July 1985, without a start date, on art. 72, and 1 January 2014 for the words on who falls under art. 71. The 2021 and 2022 changes of art. 71 do not touch that group. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-04f6c8284be252cc71db278d (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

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

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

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

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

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

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-145d86fa06a41355bf2f0453 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-5e90c29e78d79bc7187961fe (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978-recopy-2026-12 p-93a6aa025365ae55f007b75f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-4e5463d1eae91163b8291f2c (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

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

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### employment-contracts-act-1978-recopy-2026-12 p-766175df14c185591d15bd7b (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 31/1. [1 § 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
§ 2. De arbeidsrelatie die bestond vóór de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
§ 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-1087d9b13835873bdda46fce (cited by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 31/2. [1 Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.]1
----------
(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-67b075ce9ed54cdccace3661 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 32. Behoudens de algemene wijzen waarop de verbintenissen te niet gaan, nemen de verbintenissen voortspruitende uit de door deze wet geregelde overeenkomsten een einde :
1° door afloop van de termijn;
2° door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;
3° door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden tot beëindiging voorhanden is;
4° door de dood van de werknemer;
5° door overmacht.
```

### annual-holidays-royal-decree-1967 p-2f0e0d908d8fa23046b9e859 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 67bis. [1 De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.]1
----------
(1)<Ingevoegd bij KB 2023-02-08/08, art. 7, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-8ab884bc9d2aba340bc2ff02 (cited by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 68.Mogen niet als jaarlijkse vakantiedagen worden aangerekend :
1° de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar;
2° [3 a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;]3
3° de bij de wetten en besluiten tot reglementering van de arbeidsduur en de zondagrust opgelegde rustdagen;
4° de gewone inactiviteitsdag wanneer de wekelijkse arbeid over vijf dagen verdeeld is en elke andere gewone inactiviteitsdag die voortvloeit uit de vermindering van de arbeidsduur beneden de wekelijkse limiet, vastgesteld door de wetten op de arbeidsduur en hun uitvoeringsbesluiten; een gewone inactiviteitsdag mag evenwel per schijf van zes, al dan niet opeenvolgende vakantiedagen, als vakantiedag aangerekend worden, onder voorbehoud echter van andere beschikkingen die in paritair comité worden getroffen.
----------
(1)<KB 2013-08-30/31, art. 10, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2019-12-20/31, art. 7, 058; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-9e6e9490249a872a6830db26 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 69. Bij ontstentenis van een vaststelling van de vakantiedata overeenkomstig de procedure, voorzien in artikel 63, mag de Minister van Sociale Voorzorg, wanneer de organisatie van het arbeidsproces het vereist, een of meer ondernemingen toelating geven de vakantie te spreiden, op voorwaarde echter dat de in artikel 64, 3° en 4°, voorziene bepalingen worden geëerbiedigd.
```

### employment-contracts-act-1978-recopy-2026-12 p-4268776a0b7d2cda02d18ffb (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 92. Onverminderd de bepalingen van artikel 91, heeft de handelsvertegenwoordiger recht op commissieloon voor de orders door de cliënteel gegeven tijdens de gehele duur van de schorsing of tijdens een periode van drie maanden volgend op het einde van de overeenkomst, wanneer hij bewijst dat hij gedurende de uitvoering van zijn overeenkomst met de klant rechtstreeks contact heeft tot stand gebracht dat gevolgd werd door feiten die tot de aanvaarding van bedoelde orders hebben geleid.
```

### employment-contracts-act-1978-recopy-2026-12 p-f6255ff970977f66c0035665 (cited by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 93. De handelsvertegenwoordiger die een bij overeenkomst bepaalde cliënteel of sector alleen moet bezoeken, heeft tijdens de uitvoering van zijn overeenkomst recht op commissieloon voor de zaken die de werkgever zonder de tussenkomst van de handelsvertegenwoordiger met die cliënteel of in die sector sluit.
Hij heeft insgelijks recht op dat commissieloon voor de zaken die afgesloten worden tijdens de schorsing of na het einde van de overeenkomst, voor zover de order tijdens de uitvoering van de overeenkomst is doorgegeven.
```

### employment-contracts-act-1978-recopy-2026-12 p-805e876fec3f6e43a7831abc (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 94. Hebben de aanvaarde orders betrekking op gespreide leveringen, dan heeft de handelsvertegenwoordiger, ingeval zijn overeenkomst een einde neemt, recht op commissieloon voor de leveringen die gedurende zes maanden na het einde van de overeenkomst worden gedaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-9556bb223f2439fb11eb6809 (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 98. Bij ontstentenis van contractuele bepalingen, is het commissieloon eisbaar vijftien dagen na de afgifte van de staat en eventueel van de in artikel 97 bedoelde documenten.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, wordt deze maandelijks uitbetaald.
```

### employment-contracts-act-1978-recopy-2026-12 p-b091b82d3c22b405e2ab8986 (cited by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 99. Ingeval de overeenkomst een einde neemt, (...), is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen. <W 1985-07-17/41, art. 14, 010>
Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order.
Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-05ceb0ba7b268d0658a7f157 (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 100. Het commissieloon verschuldigd tijdens de uitvoering, gedurende de schorsing of na het einde van de overeenkomst, brengt rechtens intrest op vanaf de datum van de eisbaarheid ervan.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, brengt het rechtens intrest op vanaf de normale betaaldag.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (context by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (cited by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-796512384cb6d4613548a38e (context by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-7b656d153812999af27e693d (context by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 3. De arbeidsovereenkomst voor bedienden is de overeenkomst waarbij een werknemer, de bediende, zich verbindt, tegen loon, onder gezag, (...) van een werkgever in hoofdzaak hoofdarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-073d930445fa86485088a8b6 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 87. De bepalingen van titel III, artikel 86 uitgezonderd, en van deze titel zijn toepasselijk op de arbeidsovereenkomst voor handelsvertegenwoordigers.
```

### employment-contracts-act-1978-recopy-2026-12 p-880d60e6da85666f993b73bc (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 88. Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen, zelfs indien hij door zijn werkgever wordt belast met bijkomstig werk dat van andere aard is dan de handelsvertegenwoordiging. Dat voordeel wordt, met uitzondering van het bij artikel 90 toegekende recht, niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cliëntele.
```

### employment-contracts-act-1978-recopy-2026-12 p-95ac24c23c088a882c0857e6 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 89. Het loon van de handelsvertegenwoordiger bestaat hetzij uit een vaste wedde, hetzij uit commissieloon, hetzij gedeeltelijk uit een vaste wedde en gedeeltelijk uit commissieloon.
```

### employment-contracts-act-1978-recopy-2026-12 p-c3e42d134d7449ee95278209 (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 90. Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger.
Iedere order wordt vermoed aanvaard te zijn behoudens weigering of voorbehoud door de werkgever aan zijn handelsvertegenwoordiger schriftelijk medegedeeld binnen een in de overeenkomst bepaalde termijn. Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order.
```

### employment-contracts-act-1978-recopy-2026-12 p-3b2c27f465d45fcbf5607b27 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 91. Onverminderd de bepalingen van de artikelen 70 tot 73 en 76, heeft de handelsvertegenwoordiger recht op commissieloon voor de orders die hij heeft aangebracht, zelfs als zij worden aanvaard tijdens de schorsing of na het einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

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

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e)

```text
[6 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van § 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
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

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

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

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-4a18524815897c8c2593e09a (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 54.§ 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
§ 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de gecoördineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde gecoördineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde gecoördineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
§ 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

