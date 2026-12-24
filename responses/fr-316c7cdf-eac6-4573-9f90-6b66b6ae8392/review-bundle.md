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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 }
]
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `0153f9785a60075d90484a1a2cf7ef80d63e03e0fa87b8163f1b62443d799ed4`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e8","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]}],"timing":[{"text":"The duty applies from 1 June 2027. The decree of 26 June 2026 replaced the earlier start date of 1 September 2026 in art. 62. Until then this rule is not in force.","evidenceIds":["e7","e8"]},{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 52 (passage p-57ae1811c145dda158379e08) lets the two Flemish ministers jointly set the minimum dimensions and special placement conditions of traffic signs and the way works and obstructions are signalled; it is a delegation to the ministers, not a condition of the art. 55 duty, and is not claimed here. Their joint decree is not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-463f2473-456a-4bcd-aec2-3424e28af1d4

- inputSha256: `e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (cited), wellbeing-at-work-code-2017/p-91f31a1292ea3033c10b6e28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 1° and 2°: containment level in laboratories and rooms for laboratory animals that work with agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden."}],"actor":{"text":"The employer who runs the laboratory or the animal rooms.","evidenceIds":["e1"]},"action":{"text":"Sets measures in line with annex VII.1-2 on the basis of the risk analysis, after the containment level required for the agents has been determined from their classification.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The work is done in a laboratory, including a diagnostic laboratory, or in rooms for laboratory animals that were deliberately infected with agents of group 2, 3 or 4 or that are or may be carriers of them.","evidenceIds":["e1"]},{"text":"Laboratories that work with these agents for research, development, teaching or diagnosis set containment measures in line with annex VII.1-2 to keep the risk of infection to a minimum.","evidenceIds":["e4"]}],"exceptions":[{"text":"Where a strain is attenuated or has lost known virulence genes, the containment measures that follow from the classification of the parent strain may not be necessary, depending on a further risk assessment at the workplace. The article gives as a case the use of such a strain as a product, or part of a product, for prophylactic or therapeutic purposes (art. VII.1-24).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Group 2: work zones with at least containment level 2. Group 3: at least level 3. Group 4: at least level 4.","evidenceIds":["e5","e6","e7"]},{"text":"Work with several agents: at least the level that matches the agent of the highest group.","evidenceIds":["e8"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","The levels are minimum levels, subject to art. VII.1-24 on attenuated strains and strains that lost known virulence genes. The risk analysis remains the basis for the measures.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories and animal rooms (art. VII.1-21, 1° and 2°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: laboratories and animal rooms (art. VII.1-21, 1° and 2°)."}]}
```

## lk-5f1676d3-256b-46be-a49b-90427d0fef67

- inputSha256: `2397870f1ed581325f52e4cec68b3361ebd67734aae8a98303e30912ed2f0d69`
- dependencyDigests: `{}`
- passages: road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-09163eaf5d12d26e7e46c833 (cited), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (cited), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (context), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f1676d3-256b-46be-a49b-90427d0fef67","kind":"obligation","title":"Ministerial decree of 7 May 1999, arts. 3 and 4: past the works the contractor places a black board showing in yellow the name and telephone number of the person responsible for the signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende"},{"id":"e5","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m."},{"id":"e6","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e7","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-09163eaf5d12d26e7e46c833","quote":"b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.\nDe letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e8","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-09163eaf5d12d26e7e46c833","quote":"4.2. Werken die het verkeer weinig hinderen.\nHet betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden."}],"actor":{"text":"The contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Places past the works a board that shows, in yellow on a black background, the name and telephone number of the person responsible for the signalling.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Art. 21 of the Ghent regulation on infrastructure and utility works also has the utility company or client show this contact on such a board during the works, with a reference to the ministerial decree.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Second-category works (art. 3): between 50 m and 100 m past the work, letters and figures at least 0.12 m high.","evidenceIds":["e1","e5"]},{"text":"Third-category works that strongly hinder traffic (art. 4.1): at most 50 m past the work, letters and figures at least 0.06 m high.","evidenceIds":["e7"]},{"text":"Third-category works that hinder traffic little (art. 4.2: less than one lane, or the width of a lane, is taken from the carriageway, or the works are beside the carriageway but influence its traffic): at most 30 m past the work, letters and figures at least 0.06 m high.","evidenceIds":["e2","e6","e8"]}],"limitations":["Source: ministerial decree of 7 May 1999 on the signalling of works and traffic obstacles on the public road (`road-works-signalling-ministerial-decree-1999`, Justel consolidation; repealed for the Walloon Region from 1 March 2021). Second category: roads above 50 km/h up to 90 km/h; third category: roads up to 50 km/h; the rules for other categories are not stated here.","Whether the decree stays in force in Flanders once the Road Code of 1975 is repealed there (1 June 2027), and whether a Flemish implementing decree replaces it, was not verified (Justel lists no implementing decree of the Flemish regulation).","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the board with the signalling contact's name and telephone number.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: the board with the signalling contact's name and telephone number."}]}
```

## lk-85725166-d918-4cf5-b130-1879661daa97

- inputSha256: `a6426fc8d735b0e6988e6d9bc763ede81d1f3564fb8076fa0e51306afb1eec62`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (context), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (context), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (context), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85725166-d918-4cf5-b130-1879661daa97","kind":"obligation","title":"Foreign Workers Act art. 4 (Flemish variant): an employer who wants to employ a foreign worker needs a prior work permit and may use the worker only within its limits","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."}],"actor":{"text":"An employer who wants to employ a foreign worker in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work permit beforehand from the staff designated by the competent authority, and uses the worker only within the limits of that permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is not granted if the foreign national entered Belgium to work before the employer obtained it. Implementing rules can derogate from this.","evidenceIds":["e3","e4"]},{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Implementing rules can derogate, in the cases they set, from the duty to have a prior work permit (art. 4, § 1, third paragraph).","evidenceIds":["e5"]},{"text":"Employers of workers in the categories exempted from the work card under art. 7 are exempt from the work permit.","evidenceIds":["e6"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e10"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e7"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","For longer employment the Flemish decree works with an authorisation to work ('toelating tot arbeid') in the combined procedure, which this record does not cover.","The worker's own duty to have a work card is recorded in lk-bee6f095-281a-404c-abcb-fe60eac26c79.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the employer's prior work permit.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the employer's prior work permit."}]}
```

## lk-bee6f095-281a-404c-abcb-fe60eac26c79

- inputSha256: `37c3d74b5328391dfb4d85c127cb92583d4aa4d6997efdaefb3c980c51a9b545`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bee6f095-281a-404c-abcb-fe60eac26c79","kind":"obligation","title":"Foreign Workers Act art. 5 (Flemish variant): a foreign worker needs a prior work card and may work only within its limits; no card is needed with a joint or provisional work permit (art. 6)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."}],"actor":{"text":"A foreign worker who wants to work in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work card beforehand from the staff designated by the competent authority, and works only within the limits of that card.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"No work card is needed where the employer has obtained a joint work permit (art. 4, § 3) or a provisional work permit (art. 4, § 4).","evidenceIds":["e3"]},{"text":"In Flanders a joint work permit can be issued, for applications based on art. 18 of the decree of 7 December 2018, for a group of at least fifteen workers.","evidenceIds":["e4"]},{"text":"Implementing rules can exempt categories of foreign workers from the work card (art. 7).","evidenceIds":["e5"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e6"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","For longer employment the Flemish decree works with an authorisation to work ('toelating tot arbeid') in the combined procedure, which this record does not cover.","No provision on provisional work permits (art. 4, § 4) was found in the archived Flemish Government decree of 7 December 2018; whether they are still issued in Flanders is UNKNOWN.","The employer's duty to have a work permit is recorded in lk-85725166-d918-4cf5-b130-1879661daa97.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the foreign worker's prior work card.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the foreign worker's prior work card."}]}
```

## lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750

- inputSha256: `feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25"}`
- passages: wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","kind":"obligation","title":"Codex on well-being at work, art. VII.1-22: containment in industrial processes that use agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen"}],"actor":{"text":"The employer who runs the industrial process.","evidenceIds":["e1"]},"action":{"text":"Applies the principles on containment levels of art. VII.1-21, 1°, second paragraph, starting from the measures of annex VII.1-3.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The industrial process uses biological agents of group 2, 3 or 4.","evidenceIds":["e1"]},{"text":"On the basis of the risk assessment, the Minister may decide on suitable measures for this industrial use, on the advice of the bodies the Minister considers competent.","evidenceIds":["e4"]}],"limitations":["Whether the Minister has taken such a decision is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only industrial processes (art. VII.1-22).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: industrial processes (art. VII.1-22)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e2"],"note":"Art. VII.1-22, 1°, applies the containment principles of art. VII.1-21, 1°."}]}
```

## lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a

- inputSha256: `cb30d3907241146b423b79a67f71d60f0d2dfffb951e88299c23fc6a33669036`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (context), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (cited), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context), electrical-installations-book-3-2025-nl/p-e8ce750bd2d80184d07f11df (context), electrical-installations-book-3-2025-nl/p-b13bea05027d943d3d97ae90 (cited), electrical-installations-book-3-2025-nl/p-a305f9c20679c16c12afc74c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a","kind":"amendment","title":"AREI Book 3, subsection 7.1.3.4: from 1 October 2026 supports of temporary high-voltage overhead lines need no anti-climbing device, on condition of measures giving at least equivalent safety (royal decree of 20 July 2026, art. 4)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie)."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"},{"id":"e5","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-b13bea05027d943d3d97ae90","quote":"Al de gemakkelijk te beklimmen steunen voor luchtlijnen op laagspanning van 2e categorie en op\nhoogspanning, worden op een hoogte van ten minste 3 m van de grond en op een afstand van ten minste\n2 m van de geleiders uitgerust met een voorziening die de beklimming zonder speciale hulpmiddelen\nmoeilijk maakt."},{"id":"e6","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-b13bea05027d943d3d97ae90","quote":"Deze klimwering is niet verplicht :\n1. voor steunen van lijnen geplaatst in de aanhorigheden en op de binnenplaatsen van industriële\nbedrijven;"}],"actor":{"text":"Not named in the amendment. It changes AREI Book 3, part 7, chapter 7.1, section 7.1.3, subsection 7.1.3.4.","evidenceIds":["e2"]},"action":{"text":"Lifts the duty to fit an anti-climbing device for the supports of temporary high-voltage overhead lines (new point 3 of the second paragraph of subsection 7.1.3.4). The general rule requires supports that are easy to climb, for overhead lines at low voltage of the second category and at high voltage, to have a device that makes climbing without special aids difficult, at least 3 m above the ground and at least 2 m from the conductors.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Technical measures (with material elements) and/or organisational measures are taken that offer at least an equivalent level of safety. Preventing access by a barrier, camera surveillance and access detection are the examples given.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 October 2026: the decree enters into force on the first day of the second month after the month of its publication in the Belgian Official Gazette (art. 36), and it was published on 10 August 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. The Justel header gives 10 August 2026, the publication date, as the date of entry into force; art. 36 is the legal text and gives 1 October 2026.","The general rule and the opening words that point 3 completes are read in the archived Dutch text of Book 3. The other exemptions of the paragraph (points 1 and 2) are not recorded here. Only the anti-climbing device is lifted, not other safety rules for these lines.","Exact quotations from the successful structured-document artifact. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from arei-amendment-royal-decree-2026-07-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07

- inputSha256: `56984ccf352fe9bbcdba16e6e47612dfc74a31cb398e36585f418210035209c8`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25", "lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750": "feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6"}`
- passages: wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (cited), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07","kind":"threshold","title":"Codex on well-being at work, art. VII.1-23: at least containment level 3 where an agent cannot yet be definitively assessed and its intended use may cause a serious health risk","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f3e8ac18137d616e24b1270","quote":"Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The employer who carries out activities within arts. VII.1-21 and VII.1-22.","evidenceIds":["e1"]},"action":{"text":"Has these activities carried out only in workplaces with at least containment level 3.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"No definitive assessment of the biological agent has been possible yet.","evidenceIds":["e1"]},{"text":"There are also indications that the intended use can lead to a serious risk to the health of the workers. Both conditions must be met.","evidenceIds":["e1"]}],"quantities":[{"text":"At least containment level 3.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only agents without a definitive assessment (art. VII.1-23).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: agents without a definitive assessment (art. VII.1-23)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-21."},{"type":"DEPENDS_ON","target":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-22."}]}
```

## lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb

- inputSha256: `8e99a8b89ce90c30ab61d0a4126f9b79e09bc7ed66d6a5d5f0828181482b59d2`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-bbf3ecfa50fbea22b71ef998 (context), foreign-workers-act-1999-recopy-2026-12/p-1764289d15457280d71c2d61 (cited), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (cited), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb","kind":"definition","title":"Foreign Workers Act of 30 April 1999 arts. 2 and 3, for the regional variants still in force (not the Brussels-Capital Region since 1 October 2024): foreign national, third-country national, and assimilation of foreign nationals who work under another's authority without an employment contract","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen."}],"actor":{"text":"Employers and foreign workers within the Act's scope, where the Act still applies.","evidenceIds":["e3"]},"action":{"text":"\"Foreign nationals and workers\" are those without Belgian nationality; a \"third-country national\" is anyone who is not an EU citizen and does not enjoy EU free-movement rights; foreign nationals who work under another person's authority other than under an employment contract count as foreign workers, and those who employ them count as employers.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region from 1 October 2024 (ordinance of 1 February 2024, art. 25), so these definitions do not apply there from that date.","evidenceIds":["e6"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom only arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable. Arts. 2 and 3 are not on that list. The archived consolidation nevertheless still shows Flemish and German-speaking variants that were amended after that date. How far the federal repeal reaches is UNKNOWN from this text.","evidenceIds":["e7"]},{"text":"Performing artists are presumed to be engaged under an employment contract for white-collar workers, unless the contrary is proven (art. 3, last paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Repeal dates given by the publisher: 24 December 2018 (Act of 9 May 2018, with the exception for young au pairs) and 1 October 2024 (Brussels-Capital Region).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, arts. 2 and 3 (no Flemish variant shown for these articles).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The jurisdiction field stays BE because it cannot name several regions together. It does not mean that arts. 2 and 3 apply in the whole of Belgium: read it with the conditions. Whether arts. 2 and 3 apply in the Walloon Region, the Flemish Region and the German-speaking Community today was not confirmed in regional legislation, and neither the Act of 9 May 2018 nor the ordinance of 1 February 2024 was read for this record.","The German-speaking variant of art. 2 was not used.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### wellbeing-at-work-code-2017 p-b6c52ac87b1b2fb09b9e1124 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-24. Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats. Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden.
HOOFDSTUK VI. - Bijzondere bepalingen betreffende het gebruik van scherpe medische instrumenten in de ziekenhuis- en gezondheidszorgsector
Afdeling 1.-. Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-91f31a1292ea3033c10b6e28 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-25. � 1. Dit hoofdstuk is van toepassing op de werkgevers die instaan voor het beheer, de organisatie en de verstrekking van gezondheidszorg en rechtstreeks daarmee samenhangende diensten of werkzaamheden, evenals op de werknemers die ze tewerkstellen.
� 2. In toepassing van artikel 9, � 1 van de wet is de werkgever, indien in zijn inrichting werkzaamheden worden uitgevoerd door aannemers en, in voorkomend geval, onderaannemers wiens werknemers worden blootgesteld aan het risico verwond en/of ge�nfecteerd te raken door een scherp medisch instrument tijdens de uitvoering van hun werk, ertoe gehouden:
1� informatie te verstrekken aan deze aannemers over de risico's van scherpe medische instrumenten en over de te nemen preventiemaatregelen bedoeld in de afdelingen 2 tot 4;
2� zich ervan te vergewissen dat deze werknemers van de aannemers en onderaannemers, de nodige opleiding en instructies in verband met scherpe medische instrumenten en de te nemen preventiemaatregelen hebben ontvangen;
3� de risico's van scherpe medische instrumenten en de te nemen preventiemaatregelen toe te lichten tijdens het aan zijn inrichting specifiek onthaal;
4� ervoor te zorgen dat deze aannemers de maatregelen inzake de preventie van verwonding en/of infectie door een scherp medisch instrument naleven.
Afdeling 2.-. Risicoanalyse en preventiemaatregelen
```

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
3.2.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-09163eaf5d12d26e7e46c833 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
4.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
4.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
4.2.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting, aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag vervangen worden door of aangevuld met een inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het werk.
5.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3° zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-43e9714899f677a406998571 (context by lk-85725166-d918-4cf5-b130-1879661daa97)

```text
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het voorgaande lid.
§ 3. [3 De Regering]3 kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. [1 De Regering kan bepalen]1 op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DDG 2016-04-25/10, art. 44,3°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-71ad866bf10517fd958372bf (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :
1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;
2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4.
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen.
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
Art. 7_DUITSTALIGE_GEMEENSCHAP.
[1 De Regering kan de door haar bepaalde categorieën van buitenlandse werknemers vrijstellen van de verplichting een arbeidskaart te verkrijgen.]1
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
----------
(1)<DDG 2016-04-25/10, art. 50,1°, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK IV. - Voorwaarden en nadere regelen tot verkrijging van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 8. § 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door de Koning zonder dat elk van deze bedragen meer mag bedragen dan maximum (12 EUR). <KB 2000-07-20/66, art. 2, 002; Inwerkingtreding : 01-01-2002>
Art. 8_VLAAMS_GEWEST.
§ 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. [1 De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid.
De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling. Het bedrag mag niet hoger zijn dan 250 euro per aanvraag.
Het bedrag van 250 euro, vermeld in het tweede lid, wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
In het eerste lid wordt onder gecombineerde aanvraagprocedure verstaan: elke procedure op basis van een gecombineerde aanvraag die door een onderdaan van een derde land of zijn werkgever wordt ingediend om te worden gemachtigd om op het Belgische grondgebied te verblijven en er te werken, en die tot een beslissing in verband met deze aanvraag leidt]1.
----------
(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>
Art. 8_DUITSTALIGE_GEMEENSCHAP.
§ 1. [1 De Regering bepaalt]1 de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
[3 Zij]3 kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### flemish-foreign-workers-government-decree-2018 p-91d486a8f2424b81759715ab (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§2. De geldigheidsduur van de arbeidsvergunning en de arbeidskaart stemmen overeen met de geldigheidsduur van de toelating tot arbeid.
De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is.
```

### flemish-foreign-workers-government-decree-2018 p-f0677303d073b8693cb1a5ef (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§3. In toepassing van de eerste paragraaf, 1°, kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers.
Het personeelslid van de bevoegde overheid dat conform paragraaf 4 is aangewezen wint, bij de beoordeling van de aanvraag vermeld in het eerste lid, het advies in van het bevoegde paritaire comité.
```

### flemish-foreign-workers-government-decree-2018 p-96e6aad92c96d0198f0095d5 (context by lk-85725166-d918-4cf5-b130-1879661daa97)

```text
De toelating tot arbeid voor onbepaalde duur geldt voor alle beroepen die in loondienst worden uitgeoefend.
Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever.
```

### flemish-foreign-workers-government-decree-2018 p-fbed6e0233fbbd314169feed (cited by lk-85725166-d918-4cf5-b130-1879661daa97)

```text
De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-737c3dedc4ea309cab12ea52 (context by lk-85725166-d918-4cf5-b130-1879661daa97)

```text
De toelating tot arbeid kan aan bijzondere voorwaarden worden verbonden. Die voorwaarden worden in de beslissing tot toekenning van de toelating tot arbeid vermeld.
```

### foreign-workers-act-1999-recopy-2026-12 p-60c5f4f0b756908dd8f273fd (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 4/1. [1 De werkgever die een onderdaan van een derde land wenst tewerk te stellen moet :
1° vooraf nagaan of deze beschikt over een geldige verblijfsvergunning of een andere machtiging tot verblijf;
2° ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar houden voor de bevoegde inspectiediensten;
3° aangifte doen van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 13, 004; Inwerkingtreding : 04-03-2013>
```

### foreign-workers-act-1999-recopy-2026-12 p-e4fd9011c2bfd869e0941e3f (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 5. Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
Art. 5_VLAAMS_GEWEST.
Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>
Art. 5_DUITSTALIGE_GEMEENSCHAP.
[1 Om in het Duitse taalgebied arbeid te verrichten]1, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DDG 2016-04-25/10, art. 46,1°, 006; Inwerkingtreding : 01-01-2016>
```

### flemish-foreign-workers-government-decree-2018 p-9f25dc26c8931c50cd3bbd39 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§4. Het hoofd van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie van het Vlaams Ministerie van Werk, Economie, Wetenschap, Innovatie, Land-bouw en Sociale Economie, vermeld in artikel 29/1, eerste lid van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse ad-ministratie wijst bij de bevoegde overheid de personeelsleden aan die op basis van de wet van 30 april 1999 en conform dit besluit bevoegd zijn om te beslissen over al de volgende elementen:
1° de toelatingen tot arbeid;
2° de hernieuwing van de toelatingen tot arbeid;
3° de weigering en intrekking van de toelatingen tot arbeid.
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Inhoudstafel
```

### electrical-installations-book-3-2025-nl p-e8ce750bd2d80184d07f11df (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
regels van goed vakmanschap, is de volledige bescherming tegen rechtstreekse aanraking verzekerd voor
zover daarenboven de overeenstemming tussen de beschermingsinrichtingen en de doorsneden van de
beschermingsstroombanen derwijze is dat de elektrische leidingen voldoende beschermd zijn tegen
beschadigingen veroorzaakt door een aardingsfout of een kortsluiting
Onderafdeling 7.1.3.3. Bescherming door isolatie met verwijderingsmaatregelen of
bijkomende mechanische beschermingsmaatregelen
a. Bij laagspanning
De elektrische bescherming tegen elektrische schokken bij rechtstreekse aanraking is verzekerd door de
isolatie indien de geleiders van de luchtlijnen ten minste van het type CIFVB, VIFB, BXB of BAXB zijn.
De mechanische bescherming van de geleiders of kabels is verzekerd door een kabelbeschermer in
duurzaam en weerstandbiedend materiaal, op alle plaatsen waar zij kunnen beschadigd worden, met
name tot op 2,5 m boven het maaiveld.
b. Bij hoogspanning
Indien de hoogspanningsluchtlijnen van 1e categorie samengesteld zijn uit kabels voorzien van een
geaarde elektrische beschermingsstroombaan, uitgevoerd volgens de regels van goed vakmanschap, dan
is hierdoor een bescherming tegen elektrische schokken bij rechtstreekse aanraking verzekerd voor zover
daarenboven de overeenstemming tussen de beschermingstoestellen en de doorsneden van de
beschermingsstroombanen derwijze is dat de elektrische leidingen voldoende beschermd zijn tegen de
gevolgen van een aardingsfout of een kortsluiting.
Het gebruik van zulke kabels is ondergeschikt aan het aanbrengen van een bescherming tegen
```

### electrical-installations-book-3-2025-nl p-b13bea05027d943d3d97ae90 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
rechtstreekse aanraking door verwijdering, waarbij de minimumafstanden deze zijn, vereist voor blanke
laagspanningslijnen van 1e categorie, aangegeven in onderafdeling 7.1.3.6.
Daar waar, om functionele redenen deze bescherming door verwijdering niet kan geëerbiedigd worden,
moeten deze kabels tegen mechanische inwerkingen beschermd worden door middel van een
kabelbeschermer uit duurzaam en weerstandbiedend materiaal, overal waar zij kunnen beschadigd
worden, namelijk tot op 2,5 m boven het maaiveld.
Onderafdeling 7.1.3.4. Onbereikbaarheid − Beklimming van steunen
Al de gemakkelijk te beklimmen steunen voor luchtlijnen op laagspanning van 2e categorie en op
hoogspanning, worden op een hoogte van ten minste 3 m van de grond en op een afstand van ten minste
2 m van de geleiders uitgerust met een voorziening die de beklimming zonder speciale hulpmiddelen
moeilijk maakt.
Deze klimwering is niet verplicht :
1. voor steunen van lijnen geplaatst in de aanhorigheden en op de binnenplaatsen van industriële
bedrijven;
2. voor steunen die voor hun beklimming speciale hulpmiddelen vereisen, dat is het geval voor :
− betonnen palen die ofwel glad zijn, ofwel gaten hebben met een diameter kleiner dan of gelijk
aan 25 mm ofwel uitsparingen (gaten met een diameter groter dan 30 mm) die ten minste 1 m
van elkaar liggen op de eerste 3 m vanaf de grond;
− gladde metalen palen.
In de gevallen waar een antibeklimmingsinrichting vereist is moet deze efficiënt of tenminste ontradend
```

### electrical-installations-book-3-2025-nl p-a305f9c20679c16c12afc74c (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
zijn.
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 196
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Onderafdeling 7.1.3.5. Principe van bescherming door verwijdering
a. Algemeenheden
De geleiders van luchtlijnen moeten zich op een bepaalde afstand bevinden van het grondvlak van
openbare wegen, van overspannen binnenplaatsen, tuinen en terreinen en van de gebouwen. Deze
afstand wordt «minimumafstand» genoemd.
Deze minimumafstanden worden berekend en gecontroleerd voor ieder van de volgende hypothesen:
− voor metingen in een verticaal vlak: bij windstilte (de geleider wordt dus verondersteld zich in een
verticaal vlak te bevinden) en de maximale bedrijfstemperatuur van de geleider van 40 °C;
− voor metingen in een horizontaal vlak; bij een geleidertemperatuur van 15 °C en de onder normale
omstandigheden meest ongunstige horizontale normale wind zoals bepaald in punten d.2. en d.3.
van onderafdeling 7.1.6.3.
b. Bij hoogspanning
Voor wat betreft de hypothese bedoeld in 1ste streepje van punt a. voor metingen in een verticaal vlak,
moet men rekening houden met de maximale bedrijfstemperatuur voor hoogspanningslijnen van 2e
categorie.
Onderafdeling 7.1.3.6. Minimumafstanden voor verschillende types van lijnen
a. Algemeenheden
```

### foreign-workers-act-1999-recopy-2026-12 p-bbf3ecfa50fbea22b71ef998 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK II. - Definities en toepassingsgebied.
```

### foreign-workers-act-1999-recopy-2026-12 p-1764289d15457280d71c2d61 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 2.Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° de minister : de minister van Tewerkstelling en Arbeid;
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
Art. 2_DUITSTALIGE_GEMEENSCHAP.
Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° [2 ...]2
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van [2 artikel 20, lid 1, van het Verdrag betreffende de werking van de Europese Unie]2, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
(2)<DDG 2016-04-25/10, art. 42,1°,2°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

