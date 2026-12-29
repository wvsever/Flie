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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 }
]
```

## lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42

- inputSha256: `fef037ff367a2847d3f93a4974032f1604421b1d848725a0cf33793790ae74de`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-796512384cb6d4613548a38e (context), employment-contracts-act-1978-recopy-2026-12/p-d566ab74640364c4563b2dd7 (cited), employment-contracts-act-1978-recopy-2026-12/p-22401e8e653174c47d871eb1 (context), employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42","kind":"threshold","title":"White-collar economic suspension capped at sixteen weeks of full suspension or twenty-six weeks of partial work per calendar year","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying the white-collar economic suspension scheme of art. 77/4 (full suspension or partial work).","evidenceIds":["e1"]},"action":{"text":"May introduce full suspension or partial work only for the periods provided in the collective agreement or company plan of section 1 (art. 77/1), and for at most sixteen (full suspension) or twenty-six (partial work) calendar weeks per calendar year.","evidenceIds":["e9","e1"]},"conditions":[{"text":"Each notice must cover one calendar week or several calendar weeks, both for full suspension and for partial work (which under art. 77/4, § 1 has at least two working days a week).","evidenceIds":["e2","e4"]},{"text":"The duration counted is the duration the employer stated in its notice (art. 77/4, § 5, first paragraph), not only the days actually not worked. The employer may end the notice early and reinstate full-time work by individual notice to the employees; the calendar weeks after that ending are not counted only if the ending was communicated beforehand to the RVA in the form required by art. 77/4, § 1, fifth paragraph (electronic communication) (art. 77/4, § 5, second and third paragraphs).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Art. 77/7 inserted by art. 24 of the Act of 12 April 2011, in force 1 January 2012; no later amendment marker in the archived consolidated text (updated to 15 June 2026).","evidenceIds":["e8"]}],"quantities":[{"text":"Maximum 16 calendar weeks of full suspension or 26 calendar weeks of partial work per calendar year; when both schemes are combined in the same year, two weeks of partial work count as one week of full suspension. Art. 77/7 states only this equivalence: it does not by itself allow more than 26 weeks of partial work, and how the combined total is computed beyond the equivalence is not stated further and is left unknown.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 77/7 and 77/4, § 5 (Act of 3 July 1978). The collective agreement or company plan of art. 77/1 must state the duration within these maxima (separate record).","Applicable collective agreements and company plans were not read. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: Added from the archived text: weeks count by the duration stated in the notice, and weeks after an early return to full-time work are left out only if the ending was communicated to the RVA beforehand; the notice condition now includes partial work, and the action now quotes the 'periods provided in the agreement or plan' clause; the 2:1 equivalence is stated as a conversion only. The stale limitation on unverified applicability was replaced by the amendment marker of art. 77/7.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e8","e10"],"note":"Art. 77/7 of the Act of 3 July 1978 was inserted by art. 24 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The same holds for art. 77/4, § 5 (art. 21 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3ce7f2e-784b-4c65-9126-5a303469df53

- inputSha256: `4f9a1ce533cdf266fe4c11161381a32c8ced3078d0a18646c52a90b09b35799b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3ce7f2e-784b-4c65-9126-5a303469df53","kind":"deadline","title":"White-collar economic suspension: first actual day of suspension in each month reported electronically to the RVA","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt."},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"}],"actor":{"text":"Employer applying art. 77/4 of the Employment Contracts Act (economic suspension or partial work of white-collar employees).","evidenceIds":["e1"]},"action":{"text":"Reports immediately and electronically to the RVA the first day of actual suspension in each calendar month, following the detailed rules set by the King under art. 51, § 3quater, or specific rules for this section.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Channel: the communication of art. 77/4, § 1/1, first paragraph, is made through the electronic address and identification procedure set by the RVA management committee, by completing the RVA electronic form (royal decree of 14 November 2011, art. 2, which names art. 77/4, § 1/1 since 1 August 2016).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"The electronic communications of art. 2, first paragraph, of the royal decree of 14 November 2011 (which include art. 77/4, § 1/1) may be replaced by a registered letter to the RVA unemployment office of the place of establishment in the cases of art. 3 of that decree (first communication, exemption granted by the office director, technical problems with proof); a fax counts as a registered letter.","evidenceIds":["e9"]}],"timing":[{"text":"Each calendar month, immediately on the first day of actual suspension (art. 77/4, § 1/1, in force 1 October 2012).","evidenceIds":["e1","e10"]},{"text":"Window: art. 1ter of the royal decree of 14 November 2011, made for art. 51, § 3quater, requires the communication on the first day of actual suspension in the month or the next working day, or, where the employer knows for certain that the suspension will happen, at the earliest on the fifth working day before. Art. 77/4, § 1/1 refers to the rules made under art. 51, § 3quater; applying this window to white-collar employees through that reference is our reading, as art. 1ter names only art. 51, § 3quater. No specific rules for this section are archived (unknown).","evidenceIds":["e4","e8"]},{"text":"Not in force: the sentence requiring the communication to state whether the employer has a training plan under art. 77/8 (Act of 27 December 2012, art. 49) has entry into force 'onbepaald' in the archived consolidated text, so it is not part of the current duty.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4, § 1/1 (Act of 22 June 2012, art. 13, in force 1 October 2012). Unlike art. 50 and art. 51, § 3quater, § 1/1 contains no exemption where another communication was already made in the month. Art. 77/4 is available only to undertakings in difficulty bound by a collective agreement or approved company plan (arts. 77/1 and 77/2, record lk-90154822). The consequence of non-compliance (normal wage for the days actually suspended, limited to the period before a late communication) is in art. 77/4, § 6, third and fourth paragraphs (record lk-e723b887).","The wording of the RVA electronic form and its instructions are guidance and were not read; later amendments after the archived consolidated texts are not known. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: The training-plan sentence moved from title and conditions to timing as not in force; the delegation to the King, the channel (royal decree of 14 November 2011, arts. 2 and 3) and the art. 1ter window were added (e4 to e10), and links to the scope and sanction records were noted.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from rva-communications-royal-decree-2011 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e7","e10"],"note":"Art. 2 of the Royal Decree of 14 November 2011 names art. 77/4, § 1/1, only since art. 5 of the Royal Decree of 12 July 2016, in force 1 August 2016. That is the latest start among the parts stated. The duty itself in art. 77/4, § 1/1, of the Act of 3 July 1978 applies from 1 October 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d669b23c-e04d-46f2-95a1-aca2c01fd825

- inputSha256: `0f21e7044ecd82294b82373c6b5fa8d9fed13adc96c8ef781ba8ef7ec1243bdf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (cited), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (context), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d669b23c-e04d-46f2-95a1-aca2c01fd825","kind":"deadline","title":"Student contract notice periods: employer three days and student one day, or seven and three days for engagements over one month (not for students excluded from the student contract, such as, according to official guidance, those employed for more than 12 months without interruption by the same employer)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"zonder naleving van een opzeggingstermijn en zonder vergoeding"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Inwerkingtreding : onbepaald"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-84cb47c1f964c71563711595","quote":"hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-84cb47c1f964c71563711595","quote":"Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"}],"actor":{"text":"Employer or student terminating a student contract by notice.","evidenceIds":["e1"]},"action":{"text":"Observes the statutory notice period, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Articles 37, 37/1 and 37/4, first and second paragraphs, apply to these notice periods: art. 37 governs the notification of notice (stating start and duration, written form and means of notification, on pain of nullity), art. 37/1 starts the notice on the Monday after the week in which it was notified, and art. 37/4, first and second paragraphs, define seniority for calculating notice.","evidenceIds":["e3"]}],"exceptions":[{"text":"Trial period (art. 127): the first three working days are a trial period during which either party may end the contract without notice or compensation; successive trial periods in the same function under successive student contracts are prohibited (see lk-e53ded3a-6476-4e41-b038-181dc63802c4).","evidenceIds":["e4","e5"]},{"text":"Missing or incomplete writing (art. 126, second and third paragraphs): where there is no writing under art. 123, or the writing lacks the start and end dates of performance, the work schedule or the reference to the applicable schedule in the work rules, the employer is bound by the same conditions as for an open-ended employment contract, so these short notice periods do not apply to the employer; this does not apply where the employer proves that the missing schedule or reference caused the student no harm (see lk-de593022-dac8-4286-97ca-44c8d7b64efb).","evidenceIds":["e6","e7"]},{"text":"Student's termination without notice (art. 126, first paragraph): where there is no writing under arts. 123 and 124, or the required data were not communicated to the social-security collection institution, the student may end the contract at any time without notice and without compensation. The wording carries an amendment footnote with entry into force 'onbepaald'; which version is in force is UNKNOWN.","evidenceIds":["e8","e9"]},{"text":"Incapacity over seven days (art. 129): in case of incapacity for work through illness or accident lasting longer than seven days, the employer may end the contract by paying compensation equal to the wage for the notice period or its remaining part.","evidenceIds":["e10"]},{"text":"Excluded students (art. 122): the King may exclude categories of students from these rules. According to the website of the federal employment service (guidance, checked on 24 December 2026, not archived), the student contract is not open to students who have been bound to the same employer by an employment contract for more than 12 months without interruption, students in evening school or education with a limited curriculum (except in special cases) and students doing unpaid work as an internship in their curriculum. The royal decree of 14 July 1995 on these exclusions is not archived, so its exact conditions are not verified. An excluded student who has an employment contract falls under the ordinary rules: for an open-ended contract the notice periods of art. 37/2 apply (for example eight weeks for the employer from twelve months of seniority; see lk-1a8ff38e-abec-443a-af85-2af7d5816c8f) and not 3 or 7 days.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Engagement of at most one month: employer 3 days, student 1 day; over one month: employer 7 days, student 3 days; not for excluded students (see exceptions).","evidenceIds":["e1","e2","e11"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 130 read with arts. 37, 37/1, 37/4, 120-129 of the archived text.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: exceptions from arts. 126, 127 and 129 added and the condition corrected (art. 37/4, first and second paragraphs, defines seniority; form and start of notice are in arts. 37 and 37/1). The earlier limitation that arts. 37-37/4 were not read is replaced.","LR5 improvement 2026-12-11: termination for urgent reason (art. 35) is not restated here; its application to student contracts follows from art. 121 (the contract is a worker, employee or other employment contract governed by the Act) and is an inference, not a quoted rule of this record.","LR5 improvement 2026-12-11: non-triggering scenario: an employer that ends a student contract within the first three working days does so without notice under art. 127; an employer whose student contract lacks the writing required by art. 123 cannot rely on the 3- or 7-day period.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe

- inputSha256: `615db575b3fd19736af5cd6817a9a34cc35dc8ac4d532093fff6f5b99e86ff20`
- dependencyDigests: `{"lk-b17259fe-1183-4441-9840-0b82273009de": "7d6581e5aeab0df4e0abf564c44f1442cc9136bbddc5dd0af378042b4e71b34d", "lk-e8c907e8-8307-4523-9b11-335a2990ac17": "bb14197e3c9f302fa1358f64436e0c720ff6ea32fb435646c88a59670b697e22"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (context), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (cited), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (cited), employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","kind":"obligation","title":"White-collar economic suspension (Act of 3 July 1978, arts. 77/1, §§ 1-2 and 77/2): the scheme may be used only by an undertaking in difficulty (§ 4) that is bound by a sector collective agreement or, failing one, by the company-level instrument of § 2, 2° to 4° (company agreement, or an approved company plan after two weeks of fruitless negotiation where there is a union delegation; an approved company plan or a collective agreement where there is none), each instrument meeting the content and filing requirements","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- maatregelen bevatten tot maximaal behoud van de tewerkstelling;"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer of white-collar employees (bedienden) within the scope of the Act of 5 December 1968 on collective agreements and joint committees (§ 1).","evidenceIds":["e1"]},"action":{"text":"May apply the full-suspension or partial-work scheme of art. 77/4 only if the undertaking is an undertaking in difficulty within § 4 and is bound by one of the instruments of § 2 (art. 77/2).","evidenceIds":["e2","e3"]},"conditions":[{"text":"1°: a collective agreement concluded in the joint committee and filed with the registry of the Directorate-General Collective Labour Relations of the FPS Employment.","evidenceIds":["e4"]},{"text":"2°: failing a 1° agreement, for undertakings with a union delegation, a collective agreement concluded at company level. If no result is reached within two weeks after negotiations were started by formal invitation of the union delegation, the employer may meanwhile apply the scheme insofar as it is bound by a company plan approved under the procedure of § 3.","evidenceIds":["e5"]},{"text":"3°: failing a 1° agreement, for undertakings without a union delegation, a company plan approved under the procedure of § 3; or 4°: failing a 1° agreement, for undertakings without a union delegation, a collective agreement. A company plan under 2° or 3° binds the white-collar employees and the employer in the undertaking.","evidenceIds":["e6","e7","e8"]},{"text":"Every agreement or plan under 1° to 4° must expressly state that it is concluded under this chapter, be filed with the registry of the Directorate-General Collective Labour Relations, contain measures for the maximum preservation of employment, state the amount of the art. 77/4, § 7 supplement and set the duration of full suspension or partial work within the maximum of art. 77/7.","evidenceIds":["e9","e10","e11","e12","e13"]}],"timing":[{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012; §§ 1 and 2 carry no later amendment marker in the archived consolidated text.","evidenceIds":["e14"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1. This successor states §§ 1-2 and art. 77/2 only: the eligibility restriction with the full cascade of § 2, 1° to 4°, and the content and filing requirements; the § 3 procedure is in lk-e8c907e8-8307-4523-9b11-335a2990ac17 and the § 6 derogation in lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026.","Only for white-collar employees; economic unemployment of manual workers is art. 51. Which joint committee covers the employer's white-collar staff (for example PC 200), whether a sector agreement under 1° exists for it, and any intersectoral agreement were not checked. The suspension itself needs the separate art. 77/3 notice to the RVA at least fourteen days before (lk-e0ee7ef8-7827-41a5-baa3-666cf6022180) and the art. 77/4 notices.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e2"],"note":"Atomic successor: art. 77/1, §§ 1-2 and art. 77/2 (eligibility and the instrument cascade)."},{"type":"DEPENDS_ON","target":"lk-b17259fe-1183-4441-9840-0b82273009de","evidenceIds":["e2","e3"],"note":"Eligibility is limited to undertakings in difficulty within art. 77/1, § 4, defined in that record."},{"type":"DEPENDS_ON","target":"lk-e8c907e8-8307-4523-9b11-335a2990ac17","evidenceIds":["e5","e6"],"note":"Company plans under § 2, 2° and 3° must be approved under the § 3 procedure stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1, Art. 77/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7

- inputSha256: `b01933e878a2388d901c0a4b87df432817ca4a59b8cb61c045d87dd26c3b8f47`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1928f8a7b93df9225331288e (context), employment-contracts-act-1978-recopy-2026-12/p-9194726d9b15779ed79789d0 (cited), employment-contracts-act-1978-recopy-2026-12/p-a329faed031bf46d068b5af4 (context), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), employment-contracts-act-1978-recopy-2026-12/p-8a96bf77bed45de0f8d00801 (cited), employment-contracts-act-1978-recopy-2026-12/p-b304a561f50ae43f9e369c02 (cited), employment-contracts-act-1978-recopy-2026-12/p-c5682cd5dcc7d72ca353bd0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7","kind":"amendment","title":"1978 Act repealed the earlier employment-contract, employee, representative, domestic-worker and student laws; six-month transitional writing exemption","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8a96bf77bed45de0f8d00801","quote":"Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b304a561f50ae43f9e369c02","quote":"De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten."}],"actor":{"text":"Legislator (Act of 3 July 1978).","evidenceIds":["e1"]},"action":{"text":"Repealed the Act of 10 March 1900 (except arts. 40-41), the coordinated employee-contract laws of 1955, the 1963 commercial representatives law, the 1970 domestic workers law and the 1970 student employment law.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For six months after entry into force, written form for fixed-term or defined-work contracts was not required in sectors where that was customary (art. 132, now spent).","evidenceIds":["e3"]}],"timing":[{"text":"The Act applies to running contracts (art. 133).","evidenceIds":["e4"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 132, 133 and 137. Historical and transitional; no current operational effect except confirming which older laws no longer apply.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf

- inputSha256: `722a010b618b9865966a4a6df5a0f58acdcc33ae34672f47dfb1899867e57b61`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf","kind":"obligation","title":"Notice of termination of an open-ended contract: start and duration stated; employer notice only by registered letter (effective third working day) or bailiff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:","id":"e6"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.","id":"e7"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;","id":"e8"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift.","id":"e11"}],"actor":{"text":"Party terminating an open-ended contract by notice.","evidenceIds":["e1"]},"action":{"text":"Must state the start and duration of the notice period on pain of nullity; employer: by registered letter (effective the third working day after sending) or bailiff's writ; employee: also by handing over a writing.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Contracts under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all its conditions (art. 37, §§ 3 and 4): for notice by either party the notice period is the one set in the contract, and it is at least 14 days below six months and at least one month from six months (measured by seniority for an open-ended contract and by the agreed duration for a fixed-term contract). A collective agreement made generally binding by royal decree may deviate from these minimums.","evidenceIds":["e4","e6","e7","e8","e9","e10"]},{"text":"In undertakings under the joint committee for inland navigation the employer may also give notice by handing a writing to the worker.","evidenceIds":["e11"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: notice letters are outside scope; do not generate termination notices.","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d8b37195-10c2-4f59-8811-711cb7d0f863

- inputSha256: `2af1cab5184f179fc89eeb65ea13663b76fb9b8136e38ff0efbe6e24c1f4624d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1f9b13dc7d9fba9deffcaef5 (context), employment-contracts-act-1978-recopy-2026-12/p-24cc75b0a494051994f30f12 (cited), employment-contracts-act-1978-recopy-2026-12/p-e882fa7a412059bcaf4a9a7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8b37195-10c2-4f59-8811-711cb7d0f863","kind":"obligation","title":"Adoption leave from 1 January 2027: five extra weeks for requests made and leave starting from that day, on top of the maximum of six weeks per adoptive parent (Employment Contracts Act, art. 30ter, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1° met één week vanaf 1 januari 2019;\n2° met twee weken vanaf 1 januari 2021;\n3° met drie weken vanaf 1 januari 2023;\n4° met vier weken vanaf 1 januari 2025;\n5° met vijf weken vanaf 1 januari 2027."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, § 2, van het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"Has a right to five extra weeks of adoption leave on top of the maximum of six weeks per adoptive parent. The five weeks are for the adoptive parent or for both adoptive parents together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The request to the employer (art. 30ter, § 3) is made on or after 1 January 2027 and the leave starts on or after that date.","evidenceIds":["e2","e3","e4"]},{"text":"With two adoptive parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8","e6","e9"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e5"]}],"timing":[{"text":"Until 31 December 2026 the increase is four weeks (lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac). It stays four weeks for a leave that was requested or that started before 1 January 2027.","evidenceIds":["e2","e3","e7","e4"]}],"quantities":[{"text":"Five extra weeks, once for both adoptive parents together.","evidenceIds":["e2","e3","e8","e6","e9"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-5b514011-09c9-4b8e-8e58-e2212c7bf322.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the five extra weeks (from 1 January 2027).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"art. 30ter, § 1, second paragraph, 5°."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the article; no end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e2"],"note":"Successor for the five extra weeks (from 1 January 2027)."}]}
```

## lk-d98dd94e-8c3a-4991-8b73-efc786f4b246

- inputSha256: `e092daf606c8ad20a322668df548cc30823bcff4d0b683a667f9b907a84e0ff4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-02ca93620cf2779e2b96af10 (cited), employment-contracts-act-1978-recopy-2026-12/p-ddef546489c35b2981201c79 (cited), employment-contracts-act-1978-recopy-2026-12/p-075cb4672259be3068d42fa1 (cited), employment-contracts-act-1978-recopy-2026-12/p-e86ae8c3d771a853ee8f9aca (context), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-d98dd94e-8c3a-4991-8b73-efc786f4b246","kind":"obligation","title":"Homework contract in writing per worker by the start of work, with mandatory particulars; employer supplies tools where needed unless otherwise agreed and pays as agreed","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"De overeenkomst voor tewerkstelling van huisarbeiders moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"7° de overeengekomen arbeidsregeling en/of werkrooster en/of het overeengekomen minimale volume van de prestaties;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"4° de vergoeding van de kosten die verbonden zijn aan de huisarbeid;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-075cb4672259be3068d42fa1","quote":"kan de huisarbeider op elk ogenblik aan de arbeidsovereenkomst een einde stellen zonder naleving van een opzeggingstermijn of -vergoeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-02ca93620cf2779e2b96af10","quote":"1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-02ca93620cf2779e2b96af10","quote":"2° het loon te betalen op de overeengekomen wijze, tijd en plaats."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk."}],"actor":{"text":"Employer of a homeworker.","evidenceIds":["e1"]},"action":{"text":"Records the homework contract in writing for each worker by the time work starts, with the statutory particulars, and provides, where circumstances require and unless otherwise agreed, the help, tools and materials needed and pays the wage as agreed.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Particulars include identity of the parties, wage or calculation method, reimbursement of homework costs, chosen workplace(s), work description, working arrangement or schedule or minimum volume, and the joint committee.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Without a compliant written contract (other than the cost item), the homeworker may end the contract at any time without notice or indemnity.","evidenceIds":["e4"]},{"text":"Arts. 119.3 to 119.12 do not apply to workers under the National Labour Council collective agreement on telework, nor to workers outside the Act of 5 December 1968 whom the King has placed under a special telework regime (art. 119.1 § 2).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Written at the latest when the worker starts.","evidenceIds":["e1"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 119.3, 119.4 and 119.5 (in force 1997). The King may amend the particulars on proposal of the joint body.","LR5 improvement 2026-12-25: the telework exclusion and the reservation \"unless otherwise agreed\" added.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-dd61d00e-3545-4f45-af21-278127484361

- inputSha256: `dd3e00e0519d19675c094ecf38277f7fb2a895cf44a6e2853f9a1ea1ea98e86b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-05ceb0ba7b268d0658a7f157 (context), employment-contracts-act-1978-recopy-2026-12/p-eaf3878b62bbd658aafc78d0 (cited), employment-contracts-act-1978-recopy-2026-12/p-fc0aadd207f05035c72a33d9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd61d00e-3545-4f45-af21-278127484361","kind":"financial","title":"Commercial representative's eviction indemnity: three months' wage after one to five years, plus one month from the start of each further five-year period","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"is een vergoeding wegens uitwinning verschuldigd aan de handelsvertegenwoordiger die een cliënteel heeft aangebracht tenzij de werkgever bewijst dat uit de beëindiging van de overeenkomst geen enkel nadeel volgt voor de handelsvertegenwoordiger."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"Die vergoeding is pas verschuldigd na een tewerkstelling van één jaar."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"Zij is gelijk aan het loon van drie maanden voor de handelsvertegenwoordiger die bij dezelfde werkgever was tewerkgesteld gedurende een periode van één tot vijf jaar."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"Zij wordt met het loon van één maand verhoogd bij het ingaan van elke bijkomende vijfjaarlijkse dienstperiode bij dezelfde werkgever."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"berekend op grond van het maandelijks gemiddelde van het commissieloon, verdiend gedurende de twaalf maanden die aan de beëindiging van de overeenkomst voorafgaan."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"Wanneer de overeenkomst wordt beëindigd door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eaf3878b62bbd658aafc78d0","quote":"De uitwinningsvergoeding behelst niet alleen het lopende loon maar ook de voordelen verworven krachtens de overeenkomst."}],"actor":{"text":"Employer ending a commercial representative's contract without urgent reason, or whose representative ends it for urgent reason.","evidenceIds":["e6"]},"action":{"text":"Pays an eviction indemnity to a representative who brought in clientele, unless it proves the representative suffers no prejudice.","evidenceIds":["e1"]},"conditions":[{"text":"At least one year of employment.","evidenceIds":["e2"]}],"quantities":[{"text":"Three months' wage for one to five years' service, plus one month from the start of each additional five-year period (so four months once the sixth year of service begins); commission averaged over the last twelve months; includes contractual benefits.","evidenceIds":["e3","e4","e5","e7"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 101. Limited relevance to construction field service.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-25: the extra month is due when each further five-year period starts, not when it ends.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (indemnity includes contractual benefits). No claim text changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-de593022-dac8-4286-97ca-44c8d7b64efb

- inputSha256: `98bdd920038a9543670a5024af10dea32d555269f95a03bea42c1edfef1e64e9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (cited), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","kind":"deadline","title":"Student contract copy to the designated official within seven days unless the data were declared to social security; consequences of a missing contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"<W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen,","id":"e8"}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract and the receipt for the work rules to the official designated by the King within seven days after work starts.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Exempt if the employer communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the social-security collecting institution.","evidenceIds":["e2"]}],"timing":[{"text":"Within seven days after the start of the contract.","evidenceIds":["e1"]}],"quantities":[{"text":"No written contract, or missing start/end dates or working schedule: the employer is bound as under an indefinite contract, unless it proves the missing schedule caused no harm.","evidenceIds":["e4","e5"]},{"text":"Version of the first paragraph of article 126 tied to the social-security declaration: where there is no writing under articles 123 and 124, or the data set by the King were not communicated to the social-security collecting institution, the student may end the contract at any time without notice or indemnity; this version's entry into force is marked 'onbepaald'.","evidenceIds":["e3","e6","e8"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 125 and 126. Which data the King set under art. 38 of the 1996 Act (Dimona) was not read; the archived first paragraph of art. 126 has an undetermined entry into force.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The duty to send the copy of the receipt for the work rules together with the contract is quoted separately (e7).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-796512384cb6d4613548a38e (context by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-d566ab74640364c4563b2dd7 (cited by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-22401e8e653174c47d871eb1 (context by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, § 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (context by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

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

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (context by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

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

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4193835a7f64c2751dff64d4 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978-recopy-2026-12 p-4d3e2d9035b659d357c9bc1a (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4dd0280a6e1553a5699fcdd1 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, § 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-90c710bf01982876c4d3850a (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-898ee9d36a1d6fc809a54f91 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-ccf359ce17276a7123e1e7a8 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825, lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-827086bae4f59c54e076af18 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 37/2.[1 § 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.]4]2
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
[3 § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
§ 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
```

### employment-contracts-act-1978-recopy-2026-12 p-c6be9f3fdc99b1dfdf3f9dd6 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.]5
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-6518e7ffcbf5dd66faa275b1 (context by lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden vóór de in artikel 28, 2°, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (cited by lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
Art. 77/1.[1 § 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :
1° een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
3° bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
4° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1° tot 4° moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
§ 3. Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;
- het ondernemingsplan voldoet aan de bepalingen van § 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (context by lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
§ 4. Onder onderneming in moeilijkheden wordt begrepen :
1° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substantiële daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4° de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substantiële daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substantiële daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
§ 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in § 4, eerste lid, 2°, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3.
§ 6. De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (cited by lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (cited by lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-1928f8a7b93df9225331288e (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 136. <Wijzigingsbepaling>
```

### employment-contracts-act-1978-recopy-2026-12 p-9194726d9b15779ed79789d0 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 137. Opgeheven worden :
1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst, gewijzigd bij de wetten van 4 maart 1954, 30 april 1958, 20 juli 1960, 20 juli 1961, 10 december 1962, 24 december 1963, 15 april 1964, 8 en 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969 en de koninklijke besluiten van 1 maart 1971 en 17 juli 1972;
2° de bij koninklijk besluit van 20 juli 1955 geordende wetten betreffende het bediendencontract, gewijzigd bij de wetten van 20 juli 1961, 10 december 1962, 30 juli en 24 december 1963, 15 april 1964, 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969, de koninklijke besluiten van 1 maart 1971 en 17 juli 1972 en bij de wet van 11 juli 1973;
3° de wet van 30 juli 1963 tot instelling van het statuut der handelsvertegenwoordigers, gewijzigd bij de wet van 21 november 1969;
4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;
5°, (...), de wet van 9 juni 1970 betreffende de tewerkstelling van studenten. <W 1985-07-17/41, art. 20, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-a329faed031bf46d068b5af4 (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 138.[1 De inbreuken op de bepalingen van [2 de artikelen 30, § 2, 30bis, § 2, 30ter, 30quater en 30sexies]2 van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de voormelde bepalingen en de uitvoeringsbesluiten ervan.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3/3, 092; Inwerkingtreding : 01-01-2019>
(2)<W 2022-10-07/08, art. 12, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-8a96bf77bed45de0f8d00801 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 132. Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist in de bedrijfstakken en voor de categorieën van werklieden waar die vorm van overeenkomst met het gebruik overeenstemt.
```

### employment-contracts-act-1978-recopy-2026-12 p-b304a561f50ae43f9e369c02 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 133. De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten.
```

### employment-contracts-act-1978-recopy-2026-12 p-c5682cd5dcc7d72ca353bd0a (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 134. De Koning kan de bestaande wetsbepalingen wijzigen om de tekst ervan in overeenstemming te brengen met de bepalingen van deze wet.
```

### employment-contracts-act-1978-recopy-2026-12 p-ada54242bd381129218c6317 (context by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 36bis. <ingevoegd bij W 1991-06-12/30, art. 112, Inwerkingtreding : onbepaald , uiterlijk op 09-07-1992> Nietig zijn alle bedingen van de arbeidsovereenkomst waarbij de werkgever ertoe wordt gemachtigd de arbeidsovereenkomst zonder opzegging of vóór het verstrijken van de termijn te beëindigen wanneer beslag gelegd is op het loon van de werknemer ten gevolge van een kredietovereenkomst bepaald door de wet van 12 juni 1991 op het consumentenkrediet.
```

### employment-contracts-act-1978-recopy-2026-12 p-a072eff1b1d9ee2f9ca33ec3 (cited by lk-d79e60a6-03ac-4260-92d3-dea8e7652dbf)

```text
Art. 37.(§ 1.) Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht om die te beëindigen door opzegging aan de andere.
(Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden.
Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift. De handtekening van de werkgever op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving. De kennisgeving kan ook geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot.
Indien de opzegging uitgaat van de werkgever, kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot, met dien verstande dat de werknemer die nietigheid niet kan dekken en dat ze door de rechter van ambtswege wordt vastgesteld.) <W 1987-11-07/30, art. 73, 015; Inwerkingtreding : 01-01-1988>
[1 In afwijking van het vorige lid kan in de ondernemingen die onder het Paritair Comité voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift. De handtekening van de werknemer op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.]1
(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen. De vermeldingen die in die opzegging moeten voorkomen en de kennisgevingsmodaliteiten ervan, zijn in overeenstemming met § 1.) <W 1991-07-20/31, art. 115, 025; Inwerkingtreding : 1991-09-01>
[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;
2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2013-07-30/01, art. 6, 078; Inwerkingtreding : 11-08-2013>
(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-1f9b13dc7d9fba9deffcaef5 (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 § 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 § 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1° gezinslid: elke persoon die samenwoont met de werknemer;
2° familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3° een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4° zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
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

### employment-contracts-act-1978-recopy-2026-12 p-24cc75b0a494051994f30f12 (cited by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> § 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1° met één week vanaf 1 januari 2019;
2° met twee weken vanaf 1 januari 2021;
3° met drie weken vanaf 1 januari 2023;
4° met vier weken vanaf 1 januari 2025;
5° met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2° tot en met 5°.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, § 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 § 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5° of artikel 361-5, 4° van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij § 1, eerste lid.]5
§ 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
§ 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-e882fa7a412059bcaf4a9a7e (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
§ 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 § 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-02ca93620cf2779e2b96af10 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.3. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 20 is de werkgever ten aanzien van de huisarbeider verplicht om :
1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2° het loon te betalen op de overeengekomen wijze, tijd en plaats.
```

### employment-contracts-act-1978-recopy-2026-12 p-ddef546489c35b2981201c79 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.4. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> § 1. De overeenkomst voor tewerkstelling van huisarbeiders moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
§ 2. Dit geschrift moet vermelden :
1° wat de werkgever betreft : de naam, de voornamen en de hoofdverblijfplaats of de firmanaam en de maatschappelijke zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2° wat de werknemer betreft : de naam, de voornamen en de hoofdverblijfplaats;
3° het overeengekomen loon of, ingeval dit niet kan vastgesteld worden, de wijze en de grondslag voor de berekening van het loon;
4° de vergoeding van de kosten die verbonden zijn aan de huisarbeid;
5° de plaats of de plaatsen die de huisarbeider gekozen heeft om zijn werk te verrichten;
6° een beknopte beschrijving van het overeengekomen werk;
7° de overeengekomen arbeidsregeling en/of werkrooster en/of het overeengekomen minimale volume van de prestaties;
8° het bevoegd paritair comité.
§ 3. De Koning kan, op voorstel van het bevoegd paritair orgaan, de bovengenoemde vermeldingen wijzigen en vervolledigen.
```

### employment-contracts-act-1978-recopy-2026-12 p-075cb4672259be3068d42fa1 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.5. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Zo er geen geschrift is overeenkomstig de bepalingen van artikel 119.4, met uitzondering van § 2, 4°, kan de huisarbeider op elk ogenblik aan de arbeidsovereenkomst een einde stellen zonder naleving van een opzeggingstermijn of -vergoeding.
```

### employment-contracts-act-1978-recopy-2026-12 p-e86ae8c3d771a853ee8f9aca (context by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.6. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Bij ontstentenis van de in artikel 119.4, § 2, 4°, bedoelde vermelding en bij ontstentenis van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités die deze aangelegenheid regelt, is een forfaitair bedrag van 10 % van het loon verschuldigd als vergoeding van de kosten die aan de huisarbeid verbonden zijn, tenzij de werknemer met verantwoordingsstukken aantoont dat de werkelijke kosten hoger zijn dan 10 % van het " loon ".
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (context by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (context by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-05ceb0ba7b268d0658a7f157 (context by lk-dd61d00e-3545-4f45-af21-278127484361)

```text
Art. 100. Het commissieloon verschuldigd tijdens de uitvoering, gedurende de schorsing of na het einde van de overeenkomst, brengt rechtens intrest op vanaf de datum van de eisbaarheid ervan.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, brengt het rechtens intrest op vanaf de normale betaaldag.
```

### employment-contracts-act-1978-recopy-2026-12 p-eaf3878b62bbd658aafc78d0 (cited by lk-dd61d00e-3545-4f45-af21-278127484361)

```text
Art. 101. Wanneer de overeenkomst wordt beëindigd door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden, is een vergoeding wegens uitwinning verschuldigd aan de handelsvertegenwoordiger die een cliënteel heeft aangebracht tenzij de werkgever bewijst dat uit de beëindiging van de overeenkomst geen enkel nadeel volgt voor de handelsvertegenwoordiger.
Die vergoeding is pas verschuldigd na een tewerkstelling van één jaar.
Zij is gelijk aan het loon van drie maanden voor de handelsvertegenwoordiger die bij dezelfde werkgever was tewerkgesteld gedurende een periode van één tot vijf jaar. Zij wordt met het loon van één maand verhoogd bij het ingaan van elke bijkomende vijfjaarlijkse dienstperiode bij dezelfde werkgever.
Wanneer het loon van de handelsvertegenwoordiger geheel of gedeeltelijk uit commissieloon bestaat, wordt dit laatste berekend op grond van het maandelijks gemiddelde van het commissieloon, verdiend gedurende de twaalf maanden die aan de beëindiging van de overeenkomst voorafgaan.
(De uitwinningsvergoeding behelst niet alleen het lopende loon maar ook de voordelen verworven krachtens de overeenkomst.) <W 1985-07-17/41, art. 15, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-fc0aadd207f05035c72a33d9 (context by lk-dd61d00e-3545-4f45-af21-278127484361)

```text
Art. 102. De vergoedingen verschuldigd krachtens de artikelen 39 en 40 en de vergoeding wegens uitwinning brengen rechtens intrest op vanaf de datum van het einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-7797da723d6d5eb727650178 (context by lk-de593022-dac8-4286-97ca-44c8d7b64efb)

```text
[3 20° de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

