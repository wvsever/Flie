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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24

- inputSha256: `b34d877cd1883be7c6f4e129f10ae9dda14e9aff014058d7a21eced8a2c87702`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-6d217b58a290960f84f697ce (context), flemish-accessibility-decree-2009/p-7ff963a30fc70ab59fab7c1d (cited), flemish-accessibility-decree-2009/p-86f0b0050e99b656bfede429 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24","kind":"obligation","title":"Flemish accessibility regulation, art. 23 (version from 31 March 2011): every revolving door needs an alternative access or door that does not revolve, unless the revolving door is equipped with mechanisms guaranteeing use by persons with a disability","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Artikel 23. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen."}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e4"]},"action":{"text":"Provide an alternative non-revolving access or door at every revolving door.","evidenceIds":["e3","e4"]},"exceptions":[{"text":"No alternative door is needed for revolving doors equipped with mechanisms guaranteeing use by persons with a disability.","evidenceIds":["e4"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-7ff963a3…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Draaideur' is read, as in the 2009 explanatory report (p-ab437231…, read, not cited), as a revolving or turnstile door (tourniquet, turnstile or carousel door), not an ordinary hinged door. The door-width rule of art. 22 § 2 is lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2; this record states the revolving-door rule of art. 23 only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 23 (alternative access at revolving doors and its exception)."}]}
```

## lk-10de9b6f-de03-4c09-90a7-6f5405775dd2

- inputSha256: `cf51d1cf2d52c1a6126f1e4189ae69f2e0450e670770b38f5220fc0e6c1a4f17`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (context), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (cited), brussels-waste-ordinance-2012/p-41f8e43e8ddce22e28f25ef9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10de9b6f-de03-4c09-90a7-6f5405775dd2","kind":"financial","title":"Brussels waste ordinance art. 24 § 1, first paragraph: under the polluter-pays principle, the costs of waste management, including the costs of the necessary infrastructure and its operation, are borne by the first waste producer or the current or previous holders of the waste","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-185c4befd873a2d5a14e07e2","quote":"moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen."},{"id":"e9","sourceId":"brussels-waste-ordinance-2012","passageId":"p-185c4befd873a2d5a14e07e2","quote":"(1)<ORD 2021-05-06/01, art. 15, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"The first waste producer, or the current or previous holders of the waste.","evidenceIds":["e8"]},"action":{"text":"Bear the costs of waste management, including the costs of the necessary infrastructure and its operation, in accordance with the polluter-pays principle.","evidenceIds":["e8"]},"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 24 § 1, first paragraph, only, formerly stated there as a quantity. The treatment duty and proof duty of art. 23 are lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd and lk-a216e252-d4db-466a-ae6d-64cbea291828. Quotation re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","The words on infrastructure and its operation were inserted by the ordinance of 6 May 2021 (in force 22 May 2021 per the archived note). The second paragraph of § 1 (the Government develops the tariff rules for collection or treatment) and § 2 (the Government may have the producer of the product bear the costs, without prejudice to arts. 26 and 26/1) are not covered. The article sets no amount.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e8"],"note":"Atomic successor: art. 24 § 1 (polluter-pays cost bearing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e9"],"note":"Art. 24 § 1 of the Brussels waste ordinance of 14 June 2012 has this wording since art. 15 of the ordinance of 6 May 2021 added the words on infrastructure and its operation. The rule without those words is older; the ordinance applies from 7 July 2012. The ordinance of 6 May 2021 is not archived; the date is the one in the Justel note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a

- inputSha256: `53ca2b86f10b7dceeeb85b3f64a1beba2a99bdba9258aaaabecea8f8bed4d027`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context), brussels-waste-ordinance-2012/p-9ead338e0c2de934430ec9c7 (context), brussels-waste-ordinance-2012/p-7f4feebc73872198b2ef29b8 (cited), brussels-waste-ordinance-2012/p-fff314201902f5ca5aaae45f (context), eu-waste-shipment-regulation-2024-1157/p-5d08b7f2e8df18291425e34c (context), eu-waste-shipment-regulation-2024-1157/p-b0359583b6644b44de92a93e (cited), eu-waste-shipment-regulation-2024-1157/p-ce0337dd67a64af81d18d154 (cited), eu-waste-shipment-regulation-2024-1157/p-888e7ea9f33b2cd601a23d53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a","kind":"obligation","title":"Brussels waste ordinance art. 23 §§ 1 and 3: every first waste producer or other holder of waste treats its waste itself, or has it treated by a dealer or by an installation or undertaking performing waste treatment operations, or has a waste collector make arrangements for it, with due regard to arts. 6 and 17; handing the waste over for preliminary treatment to such a person does not release the first producer or holder from its responsibility for the recovery or disposal of all of the waste so transferred, and the Government may specify when that responsibility stays with the first producer or is shared or transferred along the treatment chain","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel."},{"id":"e10","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen."},{"id":"e11","sourceId":"brussels-waste-ordinance-2012","passageId":"p-7f4feebc73872198b2ef29b8","quote":"Inwerkingtreding : 7 juli 2012"},{"id":"e12","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII."},{"id":"e13","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-ce0337dd67a64af81d18d154","quote":"2. Zij is van toepassing met ingang van 21 mei 2026."}],"actor":{"text":"Every first waste producer or other holder of waste.","evidenceIds":["e1"]},"action":{"text":"Treats its waste itself, or has it treated by a dealer or by an installation or undertaking that performs waste treatment operations, or has a waste collector make arrangements for its treatment, with due regard to arts. 6 and 17 of the ordinance.","evidenceIds":["e1"]},"conditions":[{"text":"If waste of the first producer or holder is handed over for preliminary treatment to one of the persons named in § 1, the first producer or holder is not thereby released from its responsibility for the recovery or disposal of all of the waste so transferred (§ 3, first paragraph).","evidenceIds":["e2"]},{"text":"Without prejudice to Regulation (EC) No 1013/2006, the Government may specify the conditions of that responsibility and decide in which cases the first producer keeps responsibility for the whole treatment chain, or in which cases the responsibility of the first producer and the holder can be shared with or transferred to the actors of the chain (§ 3, second paragraph).","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 23 §§ 1 and 3 only. Art. 23 § 2 (collectors and transporters) is lk-a216e252-d4db-466a-ae6d-64cbea291828, art. 23 § 4 (proof of management of non-hazardous non-household waste) is lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd and art. 24 § 1 (cost bearing) is lk-10de9b6f-de03-4c09-90a7-6f5405775dd2. Quotations re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","Arts. 6 and 17 of the ordinance, to which § 1 refers, are not summarised here. Whether Government rules under § 3, second paragraph, exist was not researched; Brudalex was not checked for them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e1"],"note":"Atomic successor: art. 23 §§ 1 and 3 (treatment duty of the first producer or holder and its continuing responsibility)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-07-07","evidenceIds":["e1","e2","e10","e11","e12","e13"],"note":"Start of the Brussels waste ordinance of 14 June 2012 according to its Justel header. The Justel notes under art. 23 concern only § 4, so §§ 1 and 3 are read as original text. Art. 6, to which § 1 refers, got an extra paragraph on economic instruments from 22 May 2021. Regulation (EC) No 1013/2006, named in § 3, was replaced by Regulation (EU) 2024/1157: since 21 May 2026 the reference is read as a reference to the new regulation (its arts. 85 and 86)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-799edebd-327a-4146-a430-7ccc104f5993

- inputSha256: `847cf99adce769d4741df8718da5e06a8a65f622efe1bc199a512f774bc2912a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799edebd-327a-4146-a430-7ccc104f5993","kind":"definition","title":"Brudalex art. 1.1, 49° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'constructie' (construction) means a building (bouwwerk), engineering structure (kunstwerk), hydraulic work (waterbouwkundig werk) or a road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'constructie', in particular the rules on rubble, recycled aggregates and soil.","evidenceIds":["e1"]},"action":{"text":"Reads 'constructie' as a building, engineering structure, hydraulic work or road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 49° ('constructie'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Context in the archived text: the term is used, among others, in art. 1.1, 52° ('puin': fractions of construction and demolition waste from works on 'constructies'), art. 4.8.1 § 3, 4 (a stabilising or load-bearing function for the construction), art. 4.9.1 § 1, 2° (use in or on the soil that is not part of a construction) and art. 4.9.5 § 3 (soils or aggregates not used under a construction).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 49° (definition of 'constructie')."}]}
```

## lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c

- inputSha256: `10f44cad9d2ac08f6f66b30a85e0182dec362dfe1d1bcc0e48c97f3bad6706ae`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c","kind":"definition","title":"Brudalex art. 1.1, 48° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'openbare weg' (public road) is a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"[5 48° \"openbare weg\": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'openbare weg'.","evidenceIds":["e1"]},"action":{"text":"Reads 'openbare weg' as a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 48° ('openbare weg'). 'Constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993 and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","The ordinance of 3 July 2008 on worksites on the public road is not archived and was not read, so the content of its art. 2, 18° stays unknown; the archive holds the later Brussels ordinance of 3 May 2018 on worksites on the public road, and whether the reference now has to be read as a reference to that ordinance was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 48° (definition of 'openbare weg')."}]}
```

## lk-a216e252-d4db-466a-ae6d-64cbea291828

- inputSha256: `342c321172114b673ba37d0947955bcaeb3517da52531e1614af7d8d0df74195`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context), brussels-waste-ordinance-2012/p-9ead338e0c2de934430ec9c7 (context), brussels-waste-ordinance-2012/p-7f4feebc73872198b2ef29b8 (cited), brussels-waste-ordinance-2012/p-fff314201902f5ca5aaae45f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a216e252-d4db-466a-ae6d-64cbea291828","kind":"obligation","title":"Brussels waste ordinance art. 23 § 2: collectors and transporters deliver the waste they have collected and transported to permitted treatment installations, in accordance with arts. 6 and 17","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"§ 2. De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties, in overeenstemming met de bepalingen van de artikelen 6 en 17."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-7f4feebc73872198b2ef29b8","quote":"Inwerkingtreding : 7 juli 2012"}],"actor":{"text":"Collectors and transporters of waste.","evidenceIds":["e1"]},"action":{"text":"Deliver the collected and transported waste to permitted treatment installations, in accordance with arts. 6 and 17 of the ordinance.","evidenceIds":["e1"]},"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24), where this duty stood as a condition of the first producer or holder's duty; this record holds art. 23 § 2 only. Quotation re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","The definitions of collector and transporter in the ordinance were not read, so whether a construction company carrying its own waste is a transporter in this sense is not established here. Arts. 6 and 17 are not summarised. Registration rules for collectors and transporters are not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e1"],"note":"Atomic successor: art. 23 § 2 (delivery duty of collectors and transporters)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-07-07","evidenceIds":["e1","e2"],"note":"Start of the Brussels waste ordinance of 14 June 2012 according to its Justel header. The Justel notes under art. 23 concern only § 4, so § 2 is read as original text. Art. 6, to which § 2 refers, got an extra paragraph on economic instruments from 22 May 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9

- inputSha256: `9a4f672e1d9b83790781781002935b73b124707b86030d6cef8e885f4003cc50`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context), brussels-brudalex-2016/p-bdd18307508ef50e6be87050 (context), brussels-brudalex-2016/p-1ff815e6ea54b2455ddb6842 (cited), brussels-brudalex-2016/p-767ba7273b3597589e6081b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9","kind":"obligation","title":"Brudalex art. 3.7.1 § 2 (sorting of waste listed in chapter 17 of the waste list): the waste holder sorts the waste listed in chapter 17 of the waste list, or transports it or has it transported to a permitted treatment facility for sorting; the exemptions of §§ 3 and 4 refer only to § 1 and do not mention § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-1ff815e6ea54b2455ddb6842","quote":"Besluit (brussel) van 23-06-2022 gepubliceerd op 29-07-2022"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-1ff815e6ea54b2455ddb6842","quote":"3.7.1; 3.8.2"}],"actor":{"text":"Holder of waste listed in chapter 17 of the waste list, in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts that waste, or transports it or has it transported to a permitted treatment facility for sorting.","evidenceIds":["e1"]},"conditions":[{"text":"No exemption from § 2 is stated: § 3 (building and demolition sites not subject to a declaration or environmental permit) and § 4 (waste arising on board vehicles, trains, aircraft and ships) exempt holders only from § 1, except for sorting hazardous waste; whether § 2 applies to those holders is therefore not lifted by the text.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587 (art. 3.7.1 §§ 1-3); this record holds § 2 only, which the 2022 replacement of § 1 did not change. The sixteen streams of § 1 with the § 3 and § 4 exemptions are lk-cdd56278-f35c-457d-8125-97b9d43531b1. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","The waste list (Commission Decision 2000/532/EC, referred to in Brudalex art. 1.9) is not archived and was not read, so which waste falls under its chapter 17 is not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e1","e4","e5","e6","e7","e8"],"note":"Start of the Brussels waste decree of 1 December 2016 (Brudalex): ten days after its publication (art. 5.7 § 1), 23 January 2017 according to the Justel header. The only decree in the archived amendment list that names art. 3.7.1 is that of 23 June 2022, and the Justel note places its change in § 1 only. §§ 2, 3 and 4 are therefore read as original text. The amending decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 2 (chapter 17 waste sorted or taken to a sorting facility)."}]}
```

## lk-cdd56278-f35c-457d-8125-97b9d43531b1

- inputSha256: `d6401cb17b11e088d65059bce91bf562fa1d69472f611043d6ab478bdfcfb380`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdd56278-f35c-457d-8125-97b9d43531b1","kind":"obligation","title":"Brudalex art. 3.7.1 §§ 1, 3 and 4 (separate collection of non-household waste, § 1 in the wording of the decree of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams (PMD packaging, paper and cardboard, packaging glass, bio-waste, hazardous waste, extended-producer-responsibility waste and used cooking oil, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping, animal by-products, infectious care waste and rubble); holders of waste from building and demolition sites that need no declaration or environmental permit, and holders of waste arising on board vehicles, trains, aircraft and ships, are exempt from § 1 except for sorting hazardous waste; under art. 3.7.2 the streams may be collected in the same container or vehicle if kept apart in separate receptacles","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts the listed streams: PMD packaging without contents of at most 8 litres, dry and clean paper and cardboard, colourless and coloured packaging glass, bio-waste (garden and park waste; food and kitchen waste of offices, restaurants, wholesale, canteens, catering and shops and similar food-industry waste), hazardous waste, waste to be collected separately under extended producer responsibility and used cooking oils and fats, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film other than PMD, plastic strapping, animal by-products, infectious care waste, and rubble.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 3.7.2 (in force 1 August 2025 per the archived note): the streams of art. 3.7.1 § 1 collected in the Brussels-Capital Region may be gathered in the same container or the same vehicle, provided they are kept apart in separate receptacles.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The holder of waste produced on building and demolition sites that are not subject to a declaration or an environmental permit under the permits ordinance is not subject to § 1, except for sorting hazardous waste (§ 3).","evidenceIds":["e4"]},{"text":"The holder of waste arising on board vehicles, trains, aircraft and ships is not subject to § 1, except for sorting hazardous waste (§ 4).","evidenceIds":["e6"]}],"timing":[{"text":"The archived note after the article gives 8 August 2022 as the entry into force of § 1 as replaced by the decree of 23 June 2022 (art. 1.29); whether every listed stream applied from that day is not established on the archived text (see legalValidity).","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587 (art. 3.7.1 §§ 1-3); this record holds § 1 with the § 3 and § 4 exemptions, which refer only to § 1. The chapter 17 rule of § 2 is lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9. Added § 4 (vehicles) and art. 3.7.2 (same container if kept apart). The amending decree of 23 June 2022 with its own start and transitional clauses is not archived, so whether one of the listed streams started later than 8 August 2022 is not established. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites; separate proposition) and was not verified here. Art. 19 of the waste ordinance is held by lk-42fec2de-ed96-4293-afd9-a796190dd23a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8","e5"],"note":"Latest start among the parts this record states: art. 3.7.2 (streams in one container or vehicle) has its present wording from 1 August 2025. § 1 with the sixteen streams was replaced by art. 1.29 of the decree of 23 June 2022 from 8 August 2022; §§ 3 and 4 are older. The decrees of 23 June 2022 and 24 October 2024 are not archived; the dates are those in the Justel notes, and a separate start for single streams was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 1 with the § 3 and § 4 exemptions (sixteen streams for holders of non-household waste)."}]}
```

## lk-e17396d5-a6f0-44fa-8238-f3a9174af54b

- inputSha256: `bbab003cfef995caf6c9269786da6e3e3bc3fef292e83e0b47348b4b9f71b1fc`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e17396d5-a6f0-44fa-8238-f3a9174af54b","kind":"definition","title":"Brudalex art. 1.1, 50° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): a 'partij' (batch) is a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"50° \"partij\": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'partij', in particular the rules on recycled aggregates and soil (title IV, chapters 8 and 9).","evidenceIds":["e1"]},"action":{"text":"Reads 'partij' as a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"A batch is at most 5,000 tonnes of homogeneous environmental quality.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 50° ('partij'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 50° (definition of 'partij', at most 5,000 tonnes)."}]}
```

## lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd

- inputSha256: `3d5ce021b02adb2b7e1c29e56622e4e4d1da1f6e6f6683d2b2564495f60fee4b`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (context), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (cited), brussels-waste-ordinance-2012/p-185c4befd873a2d5a14e07e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd","kind":"obligation","title":"Brussels waste ordinance art. 23 § 4: every holder of non-hazardous waste other than household waste must be able to show that it treats the waste itself or has it treated by a dealer, an installation or undertaking performing waste treatment operations, or a collector; the proof is the waste register of art. 45 if it treats the waste itself in a permitted installation, a contract or any document issued by the installation or undertaking if it brings or has the waste brought there, or a written contract or written document from the collector or dealer confirming regular and systematic collection whatever the quantity if it entrusts the waste to them; the Government may set the form and content of the contract or proof document and lays down the control rules","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval."},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast."},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-08186b5a012c972b2b1c3f04","quote":"(2)<ORD 2021-05-06/01, art. 14, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"Every holder of non-hazardous waste other than household waste.","evidenceIds":["e3"]},"action":{"text":"Must be able to show that it treats the waste itself, or has it treated by a dealer, by an installation or undertaking that performs waste treatment operations, or by a collector.","evidenceIds":["e3"]},"conditions":[{"text":"If it treats the waste itself in an installation permitted for that treatment, it must be able to prove this with the waste register of art. 45.","evidenceIds":["e4"]},{"text":"If it brings or has the waste brought to a treatment installation or undertaking, it must be able to prove this with a contract or any document issued by that installation or undertaking and, where relevant, show that the installation or undertaking complies with arts. 6 and 17 of the ordinance.","evidenceIds":["e5"]},{"text":"If it entrusts the waste to a dealer or a waste collector, it must show this with a written contract or a written document issued by the collector or dealer confirming that the waste is collected regularly and systematically, whatever the quantity to be collected.","evidenceIds":["e6"]},{"text":"The Government may set the form and content of the contract or proof document and lays down the control rules.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9 (arts. 23 and 24); this record holds art. 23 § 4 only. The Brudalex traceability rules that the earlier record also listed are held by their own records: art. 1.6 §§ 1-3 by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, art. 1.6 § 4 by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, arts. 1.3 and 1.4 (including the invoice as traceability document) by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267; Brudalex art. 1.7 § 2, 3, which lists the art. 23 § 4 proof among the contents of the waste register, is quoted in lk-583680d9-c0ab-4506-bdfe-4987256f825d. Quotations re-checked against the archived text.","Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived (brussels-waste-ordinance-2012); whether a later amendment changed the quoted wording was not verified.","Point 3° is in the wording inserted by the ordinance of 18 December 2015 (in force 1 January 2016 per the archived note), and part of it was removed by the ordinance of 6 May 2021 (in force 22 May 2021 per the archived note); a paragraph after the Government's power was also removed by the 2015 ordinance. Earlier wordings are not archived. Arts. 6, 17 and 45 of the ordinance are not summarised here.","Flie can keep such contracts and documents per site as the company's own evidence; it must not state that a document satisfies the legal proof requirement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-790fda5e-2e52-4ea6-ad45-e82275d56bd9","evidenceIds":["e3"],"note":"Atomic successor: art. 23 § 4 (proof of management of non-hazardous non-household waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e6","e8"],"note":"Latest start in art. 23 § 4 of the Brussels waste ordinance of 14 June 2012: art. 14 of the ordinance of 6 May 2021 removed words from point 3° from this day. Point 3° itself dates from 1 January 2016 and the other parts are older. Neither amending ordinance is archived; the dates are those in the Justel notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 18 February 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-6d217b58a290960f84f697ce (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.
Voor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-7ff963a30fc70ab59fab7c1d (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 23. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 18.
Inhoud
Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen.
```

### flemish-accessibility-decree-2009 p-86f0b0050e99b656bfede429 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 24. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 19.
Inhoud
Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
Het draaivlak van een deur moet vlak zijn.
Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken.
```

### brussels-waste-ordinance-2012 p-08186b5a012c972b2b1c3f04 (cited by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2, lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

```text
Art. 23.§ 1. Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17.
§ 2. De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties, in overeenstemming met de bepalingen van de artikelen 6 en 17.
§ 3. Indien er, voor voorafgaande behandeling, afval van de eerste producent of houder wordt afgegeven aan één van de in paragraaf 1 bedoelde natuurlijke of rechtspersonen, wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel.
Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen.
§ 4. Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar.
Daarbij geldt dat :
1° als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;
2° als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;
3° [1 indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval. [2 ...]2]1
De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast.
[1 ...]1
----------
(1)<ORD 2015-12-18/36, art. 21, 004; Inwerkingtreding : 01-01-2016>
(2)<ORD 2021-05-06/01, art. 14, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Financiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### brussels-waste-ordinance-2012 p-185c4befd873a2d5a14e07e2 (cited by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2, lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

```text
Art. 24.[1 § 1.]1 Overeenkomstig het beginsel " de vervuiler betaalt " moeten de kosten van het afvalbeheer [1 , met inbegrip van de kosten voor de noodzakelijke infrastructuur en de exploitatie ervan,]1 worden gedragen door de eerste afvalproducent, de huidige of de vorige houders van afvalstoffen.
Daartoe ontwikkelt de Regering de regels van de tarifering voor het inzamelen of het behandelen van afvalstoffen, die preventie, voorbereiding voor hergebruik en recycling van afval bevorderen.
[1 § 2. Onverminderd de artikelen 26 en 26/1 kan de Regering besluiten de kosten van het afvalbeheer geheel of gedeeltelijk te laten dragen door de producent van het product waaruit het afval is voortgekomen, en de distributeurs van een dergelijk product in deze kosten te laten delen.]1
----------
(1)<ORD 2021-05-06/01, art. 15, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-41f8e43e8ddce22e28f25ef9 (context by lk-10de9b6f-de03-4c09-90a7-6f5405775dd2)

```text
Art. 24/1. [1 GEANNULEERD (Zie NOTA)]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/36, art. 22, 004; Inwerkingtreding : 01-01-2016>
(NOTA : bij arrest nr 123/2016 van 22-09-2016 (B.St. 12-10-2016, p. 69419), heeft het Grondwettelijk Hof het wijzigende artikel 22 vernietigd)
```

### brussels-waste-ordinance-2012 p-fd7c30be8f72a9d94e4aa726 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828, lk-fc5368c4-264a-48ba-b506-7c4ea6d918cd)

```text
Art. 22.§ 1. Onverminderd paragraaf 2 bepaalt de Regering de doelstellingen inzake de streefcijfers op het vlak van voorbereiding voor hergebruik, recycling en elke andere vorm van nuttige toepassing. De doelstellingen kunnen voor sommige categorieën van afvalstoffen verduidelijkt worden.
§ 2. Vanaf 2020 moeten de voorbereiding voor hergebruik en recycling van afvalstoffen, zoals ten minste papier, karton, metaal, plastic en glas uit [1 huishoudelijk afval]1, minimum in totaal 50 gewichtsprocent bereiken.
Vanaf 2020 moeten de voorbereiding voor hergebruik, recycling en andere nuttige toepassingen van materiaal, met inbegrip van opvulactiviteiten waarbij afval ter vervanging van ander materiaal gebruikt wordt, van niet-gevaarlijk bouw- en sloopafval met uitzondering van in de natuur voorkomende materialen zoals omschreven in categorie 17 05 04 van de lijst van afvalstoffen zoals bedoeld in artikel 10, een minimum van 70 % in gewicht bereiken.
De Regering is ertoe gemachtigd de nodige maatregelen te treffen om de in alinea's 1 en 2 beschreven doelstellingen te verwezenlijken.
[1 § 3. Vanaf 2025 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 55 gewichtsprocent.
Vanaf 2030 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 60 gewichtsprocent.
Vanaf 2035 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 65 gewichtsprocent.
§ 4. De voorschriften inzake de berekening van de mate waarin de doelstellingen van de paragrafen 2 en 3 verwezenlijkt zijn, zijn opgenomen in bijlage 6.
§ 5. De Regering zet een doeltreffend systeem op voor de kwaliteitscontrole en traceerbaarheid van stedelijk afval om te waarborgen dat aan de voorwaarden van paragraaf 1, punt c), en paragraaf 2 van bijlage 6 wordt voldaan. Om de betrouwbaarheid en nauwkeurigheid van de verzamelde gegevens over gerecycleerd afval te verzekeren, kan het systeem bestaan uit elektronische registers, technische specificaties voor de kwaliteitseisen voor gesorteerd afval of gemiddelde verliespercentages voor gesorteerd afval voor verschillende soorten afval en afvalbeheerpraktijken. Gemiddelde verliespercentages mogen alleen worden gebruikt wanneer er niet op een andere wijze betrouwbare gegevens kunnen worden verkregen.]1
----------
(1)<ORD 2021-05-06/01, art. 13, 008; Inwerkingtreding : 22-05-2021>
HOOFDSTUK 5. - Verantwoordelijkheid voor het beheer van afvalstoffen en uitgebreide producentenverantwoordelijkheid van producten
Afdeling 1. - Materiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### brussels-waste-ordinance-2012 p-9ead338e0c2de934430ec9c7 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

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
Dossiernummer : 2012061402
Naar boven
Naar boven
```

### brussels-waste-ordinance-2012 p-7f4feebc73872198b2ef29b8 (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

```text
Titel
2012031319
14 JUNI 2012. - Ordonnantie betreffende afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 27-06-2012 en tekstbijwerking tot 18-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 27 juni 2012
Nummer: 2012031319
bladzijde: 35675
Dossiernummer: 2012-06-14/02
Inwerkingtreding : 7 juli 2012
Deze tekst heeft de volgende teksten gewijzigd:
1986027337 1991031256 1994031489 1991031085 1984013301 1990028083 2004031136 1999031155 1992031015 1997031238
10 gearchiveerde versies
32 uitvoeringbesluiten
```

### brussels-waste-ordinance-2012 p-fff314201902f5ca5aaae45f (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a, lk-a216e252-d4db-466a-ae6d-64cbea291828)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### eu-waste-shipment-regulation-2024-1157 p-5d08b7f2e8df18291425e34c (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 84
Evaluatie
Uiterlijk op 31 december 2035 voert de Commissie, rekening houdend met onder meer de overeenkomstig artikel 73 opgestelde verslagen en de in artikel 62, lid 5, bedoelde evaluatie, een evaluatie uit van deze verordening, en meldt zij de resultaten daarvan aan het Europees Parlement en de Raad, vergezeld van een wetgevingsvoorstel indien de Commissie dat passend acht.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie met name:
a) | de efficiëntie van de procedure voor voorafgaande schriftelijke kennisgeving en toestemming zoals bedoeld in titel II, hoofdstuk 1, en met name de bijbehorende termijnen in de artikelen 8, 14, 15 en 16, onder meer door een analyse van elementen zoals het aantal bezwaren en toestemmingen, en de tijd tussen de indiening en een besluit over een kennisgeving. De Commissie kan daartoe gebruikmaken van gegevens die zijn opgeslagen in de in artikel 27 bedoelde systemen;
b) | of de bekendmaking van gegevens over de overbrenging van afvalstoffen overeenkomstig artikel 21 voldoende transparantie biedt, met name door te analyseren of en waarom de namen van de inrichtingen op de plaats van bestemming door de bevoegde autoriteiten of personen die de overbrenging regelen, op grond van de wetgeving van de Unie en de nationale wetgeving als vertrouwelijk werden beschouwd;
c) | of deze verordening voldoende bijdraagt aan klimaatneutraliteit, de totstandbrenging van een circulaire economie en het tot nul terugbrengen van verontreiniging, rekening houdend met de verslagen en gegevens die zijn gepubliceerd door de relevante agentschappen van de Unie.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie bovendien of het beginsel van gelijkheid in het Unierecht is geëerbiedigd, evalueert zij in dat verband mogelijke gevolgen voor het concurrentievermogen op een lidstaat en neemt zij waar nodig corrigerende maatregelen.
```

### eu-waste-shipment-regulation-2024-1157 p-b0359583b6644b44de92a93e (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 85
Intrekking en overgangsbepalingen
1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.
2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:
a) | artikel 30, dat niet langer van toepassing is vanaf 20 mei 2024;
b) | artikel 37, dat van toepassing blijft tot en met 21 mei 2027;
c) | artikel 51, dat van toepassing blijft tot 31 december 2025.
3. Verordening (EG) nr. 1013/2006 blijft ook van toepassing op overbrengingen waarvan overeenkomstig artikel 4 van die verordening kennis is gegeven en waarvoor de bevoegde autoriteit van bestemming vóór 21 mei 2026 een ontvangstbevestiging heeft gegeven overeenkomstig artikel 8 van die verordening. Op die overbrengingen zijn de bepalingen van deze verordening niet van toepassing.
4. Verordening (EG) nr. 1418/2007 (47) wordt ingetrokken met ingang van 21 mei 2027.
5. De nuttige toepassing of verwijdering van afvalstoffen in een overbrenging waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 9 van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk één jaar na 21 mei 2026 te zijn voltooid.
6. Overbrengingen waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk drie jaar na 21 mei 2026 te zijn voltooid.
7. Een goedkeuring vooraf van een inrichting overeenkomstig artikel 14 van Verordening (EG) nr. 1013/2006 is niet langer geldig vanaf uiterlijk vijf jaar na 20 mei 2024.
8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII.
```

### eu-waste-shipment-regulation-2024-1157 p-ce0337dd67a64af81d18d154 (cited by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
Artikel 86
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 21 mei 2026.
3. Met betrekking tot de volgende bepalingen gelden evenwel de volgende toepassingsdatums:
a) | artikel 83, punten 4), 5) en 6), is van toepassing met ingang van 20 augustus 2020;
b) | artikel 2, lid 2, punt i), artikel 7, lid 10, artikel 11, lid 5, artikel 14, lid 3, artikel 15, lid 6, artikel 18, lid 15, artikel 27, leden 2 en 5, artikel 29, leden 3 en 6, artikel 31, de artikelen 41 tot en met 43, artikel 45, artikel 51, lid 7, artikel 61, lid 7, artikel 66 en 79 tot en met 82 en artikel 83, punten 1) tot en met 3), zijn van toepassing met ingang van 20 mei 2024;
c) | artikel 39, lid 1, punt d), is van toepassing met ingang van 21 november 2026;
d) | artikel 38, lid 2, punt b), artikel 40, artikel 44, lid 2, punt a), en de artikelen 46 en 47 zijn van toepassing met ingang van 21 mei 2027, behalve artikel 40, lid 3, punt b), dat van toepassing is met ingang van 21 mei 2026;
e) | artikel 73 is van toepassing met ingang van 1 januari 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 11 april 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
H. LAHBIB
(1) PB C 275 van 18.7.2022, blz. 95.
(2) Standpunt van het Europees Parlement van 27 februari 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 25 maart 2024.
```

### eu-waste-shipment-regulation-2024-1157 p-888e7ea9f33b2cd601a23d53 (context by lk-7857f08e-3e8d-4074-89b9-fbe6c9a6a31a)

```text
(3) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(4) Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen (PB L 190 van 12.7.2006, blz. 1).
(5) PB L 39 van 16.2.1993, blz. 3.
(6) Besluit 93/98/EEG van de Raad van 1 februari 1993 betreffende de sluiting namens de Gemeenschap van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) (PB L 39 van 16.2.1993, blz. 1).
(7) Wijziging van het Verdrag van Bazel (“wijziging betreffende het verbod”), vastgesteld bij Besluit III/1 van de partijen bij het Verdrag van Bazel.
(8) Besluit 97/640/EG van de Raad van 22 september 1997 inzake de goedkeuring namens de Gemeenschap van de wijziging van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) als vastgelegd in Besluit III/1 van de Conferentie der partijen (PB L 272 van 4.10.1997, blz. 45) en Verordening (EG) nr. 120/97 van de Raad van 20 januari 1997 tot wijziging van Verordening (EEG) nr. 259/93 betreffende toezicht en controle op de overbrenging van afvalstoffen binnen, naar en uit de Europese Gemeenschap (PB L 22 van 24.1.1997, blz. 14).
(9) OESO/LEGAL/0266.
(10) Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 (verordening dierlijke bijproducten) (PB L 300 van 14.11.2009, blz. 1).
(11) Verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG (PB L 330 van 10.12.2013, blz. 1).
(12) Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45).
(13) Verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 tot vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“Europese klimaatwet”) (PB L 243 van 9.7.2021, blz. 1).
(14) Richtlijn 1999/31/EG van de Raad van 26 april 1999 betreffende het storten van afvalstoffen (PB L 182 van 16.7.1999, blz. 1).
(15) Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) (PB L 334 van 17.12.2010, blz. 17).
(16) Verordening (EU) 2020/1056 van het Europees Parlement en de Raad van 15 juli 2020 inzake elektronische informatie over goederenvervoer (PB L 249 van 31.7.2020, blz. 33).
(17) Verordening (EU) 2022/2399 van het Europees Parlement en de Raad van 23 november 2022 tot instelling van de éénloketomgeving van de Europese Unie voor de douane en tot wijziging van Verordening (EU) nr. 952/2013 (PB L 317 van 9.12.2022, blz. 1).
(18) PB L 124 van 17.5.2005, blz. 4.
(19) Richtlijn 2003/4/EG van het Europees Parlement en de Raad van 28 januari 2003 inzake de toegang van het publiek tot milieu-informatie en tot intrekking van Richtlijn 90/313/EEG van de Raad (PB L 41 van 14.2.2003, blz. 26).
(20) Richtlijn 94/62/EG van het Europees Parlement en de Raad van 20 december 1994 betreffende verpakking en verpakkingsafval (PB L 365 van 31.12.1994, blz. 10).
(21) Richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu (PB L 155 van 12.6.2019, blz. 1).
(22) Verordening (EU) 2023/2055 van de Commissie van 25 september 2023 tot wijziging van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) wat betreft synthetische polymeermicrodeeltjes (PB L 238 van 27.9.2023, blz. 67).
```

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
13° "milieu-informatie": de informatie zoals omschreven door de ordonnantie van 18 maart 2004 inzake toegang tot milieu-informatie;
14° "batterijen en accu's": bron van door rechtstreekse omzetting van chemische energie verkregen elektrische energie, bestaande uit een of meer primaire (niet-oplaadbare) batterijcellen of uit een of meer secundaire (oplaadbare) batterijcellen;
15° "afgedankte batterijen of accu's": elke batterij of accu waarvan de houder zich ontdoet, of voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
16° "band": elke volle of met lucht gevulde rubberband, met inbegrip van bandages en met uitzondering van fietsbanden;
17° "versleten band": elke band die, zonder voorbereiding voor hergebruik, niet of niet meer kan gebruikt worden voor het doel waarvoor de band oorspronkelijk bestemd was en waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
18° "elektrische en elektronische apparatuur (EEA)": apparaten die afhankelijk zijn van elektrische stromen of elektromagnetische velden om naar behoren te werken en apparaten voor het opwekken, overbrengen en meten van die stromen en velden en die bedoeld zijn voor gebruik met een spanning van maximaal 1 000 volt bij wisselstroom en 1 500 volt bij gelijkstroom;
19° "afgedankte elektrische en elektronische apparatuur (AEEA)": de elektrische en elektronische apparatuur, met inbegrip van alle onderdelen, sub-eenheden en verbruiksmaterialen die volledig deel uitmaken van het product op het moment dat het wordt afgedankt, waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen;
20° "huishoudelijk AEEA": AEEA dat afkomstig is van particuliere huishoudens en AEEA dat afkomstig is van commerciële, industriële, institutionele en andere bronnen en die naar aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afvalstoffen van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens worden gebruikt, worden in elk geval als huishoudelijk AEEA aangemerkt; In geval van twijfel over het huishoudelijk of professionele karakter van een apparaat wordt de beslissing ter goedkeuring voorgelegd aan het Instituut;
21° "vennootschappen met sociaal oogmerk": verenigingen zonder winstoogmerk en vennootschappen met sociaal oogmerk, erkend overeenkomstig het besluit van 16 juli 2010 van de Brusselse Hoofdstedelijke Regering betreffende de erkenning en de betoelaging van verenigingen zonder winstoogmerk en van vennootschappen met sociaal oogmerk die bedrijvig zijn in de hergebruik- en recyclingsector in de zin van het besluit.
22° "valoriseerbare materialen" : afvalstoffen die het statuut van afvalstoffen kunnen verliezen in het Brussels Hoofdstedelijk Gewest :
- als ze de einde-afvalfase hebben bereikt in het Vlaams Gewest volgens artikel 36 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen of
- als ze de einde-afvalfase hebben bereikt in het Waals Gewest volgens artikel 4 ter van het decreet van 27 juni 1996 betreffende afvalstoffen of als ze gevaloriseerd kunnen worden volgens de bepalingen van het besluit van de Waalse Regering van 14 juni 2001 waarbij de nuttige toepassing van sommige afvalstoffen bevorderd wordt;
23° "ordonnantie milieuvergunningen": de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
24° "ordonnantie afvalstoffen": de ordonnantie van 14 juni 2012 betreffende afvalstoffen;
25° "ordonnantie bodem": de ordonnantie van 5 maart 2009 betreffende het beheer en de sanering van verontreinigde bodems;
26° "wetboek van inspectie": het wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid, zoals ingesteld door de ordonnantie van 8 mei 2014 tot wijziging van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu alsook andere wetgevingen inzake milieu, en tot instelling van een Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid;
27° "Minister": de Minister tot wiens bevoegdheid het leefmilieu behoort.
[3 28° "Verordening (EG) nr. 1013/2006": Verordening (EG) Nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
29° "Verordening (EG) nr. 1069/2009": Verordening (EG) Nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
30° "Verordening (EU) nr. 142/2011": Verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
```

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
31° "compostering": een aerobe gecontroleerde afbraak van biodegradeerbare materie, die door het vrijkomen van biologische warmte toelaat om geschikte temperaturen te bekomen voor het ontwikkelen van thermofiele bacteriën;
32° "bijkomend inzamelpunt": inrichting voor het inzamelen van afvalstoffen zoals bedoeld in punt 14 toegevoegd na de tabel van de bijlage van het besluit van de Brusselse Hoofdstedelijke regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
33° "matras": product bestemd om op te slapen en te rusten, geschikt voor het gebruik door elk persoon voor een lange periode, bestaand uit een sterke hoes, gevuld met kernmaterialen, en dat kan worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers die bovenop de matras worden gelegd;
34° "afgedankte matras": elke matras die onder de definitie van "afvalstof" valt zoals beoogd in artikel 3, 1°, van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
35° "kunststof": een materiaal bestaande uit een polymeer zoals bedoeld in artikel 3, punt 5, van Verordening (EG) nr. 1907/2006, waaraan mogelijk additieven of andere stoffen zijn toegevoegd, en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt, met uitzondering van natuurlijke polymeren die niet chemisch zijn gewijzigd;
36° "product voor eenmalig gebruik": een product dat niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
37° "kunststofproduct voor eenmalig gebruik": een product dat geheel of gedeeltelijk van kunststof is gemaakt en niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
38° "vistuig": elk voorwerp of onderdeel van een werktuig dat wordt gebruikt in de visserij of de aquacultuur om in zee levende organismen af te zonderen, te vangen of te kweken, of dat op het zeeoppervlak drijft en wordt uitgezet met als doel dergelijke in zee levende organismen aan te trekken, te vangen of te kweken;
39° "vistuigafval": elk vistuig dat valt onder de definitie van "afvalstoffen" in artikel 3, 1°, van de ordonnantie afvalstoffen, met inbegrip van alle afzonderlijke bestanddelen, stoffen of materialen die deel uitmaakten of bevestigd waren aan dergelijk vistuig toen het werd afgedankt, werd achtergelaten of verloren raakte;
40° "vochtige doekjes": alle vooraf bevochtigde doekjes voor persoonlijke hygiëne, en huishoudelijk gebruik;
41° "ballonnen": alle ballonnen, met uitzondering van ballonnen voor industriële of andere professionele toepassingen en die niet op particuliere basis aan consumenten worden verstrekt;
42° "tabaksproducten": producten die geconsumeerd kunnen worden en die, al is het slechts ten dele, bestaan uit tabak, ook indien genetisch gemodificeerd;
43° "peuken": alle afval van tabaksproducten met plastic filters voor eenmalig gebruik en alle afval van plastic filters voor eenmalig gebruik dat op de markt is gebracht als producten die in combinatie met tabaksproducten moeten worden gebruikt;
44° "cateringmateriaal": alles wat gebruikt wordt voor het aanbieden en het nuttigen van etenswaren en drank, met uitsluiting van voorverpakte dranken of etenswaren;
45° "cateringmateriaal voor eenmalig gebruik": cateringmateriaal dat een product voor eenmalig gebruik is;
46° "bereide voedingsmiddelen": voedingsmiddelen die ter plaatse worden klaargemaakt, samengesteld, geschikt, opgewarmd, geregenereerd of ontdooid;
47° "openbare entiteit": elke rechtspersoon die behoort tot één van de categorieën bedoeld in artikel 1.3.1, 4°, van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, met uitzondering van federale en gemeenschapsoverheden en van Europese en internationale instellingen]3;
[5 48° "openbare weg": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;
49° "constructie": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;
50° "partij": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;
```

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
51° "eindgebruiker": de eigenaar, exploitant of gebruiker van het ontvangende perceel die de opdracht heeft gegeven om het gerecycleerd granulaat of de grond te gebruiken, of bij ontstentenis de aannemer belast met deze werken;
52° "puin": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie van bouw- en sloopafval afkomstig van bouw-, renovatie- of sloopwerken van constructies;
53° "gerecycleerd granulaat": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie afkomstig van de verwerking van puin;
54° "breker": een inrichting of een uitrusting voor de mechanische verwerking van puin tot gerecycleerd granulaat.]5
§ 2. [4 § 2. Onverminderd de definities in dit artikel zijn de definities van
- de ordonnantie milieuvergunningen,
- de ordonnantie afvalstoffen,
- de ordonnantie bodem,
- de Europese verordeningen bedoeld in paragraaf 1
van toepassing op het huidig besluit]4.
----------
(1)<BESL 2019-06-06/23, art. 1, 003; Inwerkingtreding : 15-08-2019>
(2)<ORD 2021-05-06/01, art. 40, 004; Inwerkingtreding : 22-05-2021>
(3)<BESL 2022-06-23/14, art. 1.1, 005; Inwerkingtreding : 08-08-2022>
(4)<BESL 2022-06-23/14, art. 1.2, 005; Inwerkingtreding : 08-08-2022>
(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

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
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-bdd18307508ef50e6be87050 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Gelet op de verordening (EG) nr. 1013/2006 van het Europees parlement en de raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
Gelet op het advies van de Inspectie van Financiën, gegeven op 2/05/2016;
Gelet op het akkoord van de Minister van Begroting uitgebracht op 2/06/2016 ;
Gelet op de uitgevoerde gender test zoals opgelegd door artikel 3 van de ordonnantie van 29 maart 2012 houdende de integratie van de genderdimensie in de beleidslijnen van het Brussels Hoofdstedelijk Gewest;
Gelet op het advies van de Raad voor het Leefmilieu voor het Brussels Hoofdstedelijk Gewest, gegeven op 29 juni 2016;
Gelet op het advies van de Economische en Sociale Raad voor het Brussels Hoofdstedelijk Gewest, gegeven op 7 juli 2016;
Gelet op advies nr. 60/161/1 van de Raad van State, gegeven op 28 oktober 2016 met toepassing van artikel 84, § 1, 1ste lid, 1° van de gecoördineerde wetten op de Raad van State;
Op voorstel van de Minister van Leefmilieu;
Na beraadslaging,
Besluit :
```

### brussels-brudalex-2016 p-1ff815e6ea54b2455ddb6842 (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Wijziging(en)
Besluit (brussel) van 17-09-2026 gepubliceerd op 30-11-2026
Gewijzigde artikelen :
3.8.7; 3.8.10; 3.8.11; 3.8.12
Besluit (brussel) van 24-10-2024 gepubliceerd op 13-02-2025
Gewijzigde artikelen :
1.1; 1.4; 1.5; 1.7; 1.10.3; 1.10.6; 1.10.7; 1.10.8; 1.10.9; 1.11.2; 1.11.6; 1.12.1; 3.1.5; 3.6.3; 3.6.2; 3.7.2; 3.9.2; 4.8.1; 4.8.2; 4.8.3; 4.8.4; 4.8.5; 4.8.6; 4.8.7; 4.8.8; 4.8.9; 4.8.10; 4.8.11; 4.8.12; 4.8.13; 4.8.14; 4.8.15; 4.8.16; 4.8.17; 4.8.18; 4.8.19; 4.8.20; 4.8.21; 4.8.22; 4.8.23; 4.8.24; 4.8.25; 4.8.26; 4.8.27; 4.8.28; 4.8.29; 4.8.30; 4.9.1; 4.9.2; 4.9.3; 4.9.4; 4.9.5; 4.9.6; 4.9.7; 4.9.8; 4.9.9; 4.9.10; 4.9.11; 4.9.12; 4.9.13
Gewijzigde artikelen :
4.9.14; 4.9.15; 4.9.16; 4.9.17; 4.9.18; 4.9.19; 4.9.20; 4.9.21; 4.9.22; 4.9.23
Gewijzigd artikel :N
Besluit (brussel) van 23-06-2022 gepubliceerd op 29-07-2022
Gewijzigde artikelen :
1.1; 1.2; 1.4; 1.5; 1.6; 1.7; 1.8; 1.10.1-1.12.1; 2.1.1; 2.2.2; 2.2.14; 2.3.1; 2.4.46; 2.4.68-2.4.82; 3.1.1; 3.1.2; 3.1.3; 3.1.4; 3.1.5; 3.2.1; 3.3.3; 3.4.2; 3.5.4; 3.5.9; 3.5.15; 3.5.18-3.5.19; 3.7.1; 3.8.2; 3.9.1-3.9.26; 4.1.2; 4.1.3; 4.1.6; 4.1.13; 4.5.1-4.5.17; 4.6.3; N
Ordonnantie (brussel) van 06-05-2021 gepubliceerd op 12-05-2021
Gewijzigd artikel :1.1
Besluit (brussel) van 06-06-2019 gepubliceerd op 05-08-2019
Gewijzigde artikelen :
1.1; 2.4.49; 2.4.66
Besluit (brussel) van 25-04-2019 gepubliceerd op 20-05-2019
Gewijzigde artikelen :
```

### brussels-brudalex-2016 p-767ba7273b3597589e6081b1 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
3.8.2-3.8.12; N
```

### brussels-brudalex-2016 p-cba703c6d50ca7b1812ef74d (context by lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.8.1. De waarde van de energie-efficiëntieformule, zoals bedoeld in voetnoot (*) van bijlage II van de ordonnantie afvalstoffen wordt vermenigvuldigd met een klimaatcorrectiefactor (CCF), zoals bepaald in bijlage 11.
Afdeling 2. [1 - Belasting op het verbranden van afvalstoffen]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
Onderafdeling 1. [1 - Definities]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
```

