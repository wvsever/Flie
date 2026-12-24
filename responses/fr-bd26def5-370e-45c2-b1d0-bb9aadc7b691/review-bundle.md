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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-9f7d6910-cca4-486b-a149-c861c825dd0f

- inputSha256: `13818c8d3b4bbc857f295c95edfc48f60a9fc421e08fbaa9fb7e9bf3429414f3`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-851c9b6bedeeb32014a658dc (context), wellbeing-at-work-code-2017/p-b80729a7a7deca2a6847ffdf (cited), wellbeing-at-work-code-2017/p-a5fd3ec382825d0f223e9879 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f7d6910-cca4-486b-a149-c861c825dd0f","kind":"definition","title":"Codex on well-being at work art. VI.1-46: inhalation exposure to a chemical agent can be assessed by measuring its concentration in the breathing zone, defined for technical reasons as a half-sphere of 30 cm radius in front of the face, centred on the midpoint of the line joining the ears; the definition does not apply when respiratory protection is used","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b80729a7a7deca2a6847ffdf","quote":"De blootstelling via de ademhaling kan worden beoordeeld door de concentratie van het chemisch agens in de ademzone te meten."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b80729a7a7deca2a6847ffdf","quote":"gedefinieerd als een halve bol met een straal van 30 cm die zich bevindt voor het aangezicht."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b80729a7a7deca2a6847ffdf","quote":"Het centrum van deze bol ligt op het middelpunt van een lijn die de oren verbindt."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b80729a7a7deca2a6847ffdf","quote":"Deze definitie is niet van toepassing wanneer ademhalingsbescherming gebruikt wordt."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Whoever assesses inhalation exposure under book VI title 1.","evidenceIds":["e1"]},"action":{"text":"Breathing zone: a half-sphere with a radius of 30 cm in front of the face, centred on the midpoint of the line joining the ears, its base in the plane through that line, the top of the head and the larynx. Inhalation exposure can be assessed by measuring the concentration in this zone.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The definition does not apply when respiratory protection is used.","evidenceIds":["e4"]}],"quantities":[{"text":"Radius of 30 cm.","evidenceIds":["e2"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","'kan worden beoordeeld' makes measurement in the breathing zone a way of assessing inhalation exposure, not a stated duty.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e1"],"note":"Atomic successor: the breathing-zone definition of art. VI.1-46, which the original recorded as a condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967

- inputSha256: `e6d30b8b4de2ea8b23702090d2948f934a762646574869381907ff7ca41c99ea`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (context), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (cited), wellbeing-at-work-code-2017/p-16157e435ada219dd264b671 (context), wellbeing-at-work-code-2017/p-569cee8213d132de67b56346 (context), wellbeing-at-work-code-2017/p-4286c416c1d5d3edde8a8094 (cited), wellbeing-at-work-code-2017/p-5edd7569f3d51fad28102f89 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967","kind":"obligation","title":"Codex on well-being at work arts. VI.1-49 and VI.1-53, first paragraph: the person who takes samples for chemical-agent exposure measurements has received specific training, holds the required qualifications, has written instructions on using the equipment and knows the possibilities and limits of the technique used","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ccc508d59411d40ac3c8ec4","quote":"De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4286c416c1d5d3edde8a8094","quote":"De persoon die de monsterneming verricht, heeft hiertoe een specifieke opleiding gekregen en beschikt over de vereiste kwalificaties om deze te verrichten."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4286c416c1d5d3edde8a8094","quote":"Daarenboven beschikt hij over schriftelijke instructies met betrekking tot de wijze waarop de ingezette apparatuur moet worden gebruikt."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4286c416c1d5d3edde8a8094","quote":"Hij is tevens op de hoogte van de mogelijkheden en beperkingen van de gebruikte techniek."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The person who takes the samples (and, in book VI title 1, the employer who organises the measurement).","evidenceIds":["e2"]},"action":{"text":"Ensure that the person taking samples has received specific training for it and holds the required qualifications, has written instructions on how to use the equipment deployed, and is aware of the possibilities and limits of the technique used.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Sampling for measurements in the context of assessing exposure to chemical agents at work (art. VI.1-49).","evidenceIds":["e1"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","The rest of art. VI.1-53 (active sampling with pumps under annex VI.1-1, C; safe transport and storage of samples; recording the data needed for the analysis and passing them to the laboratory after prior consultation) is not recorded as claims here (passage p-4286c416c1d5d3edde8a8094).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e2"],"note":"Atomic successor: the sampler qualification and instructions of art. VI.1-53, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-49, Art. VI.1-53."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a379293f-ffd8-4649-b5c4-3ed21dca312f

- inputSha256: `27455d71cd9763a02c9432bd0c80cdd1c1ec0305a194ff38de7c678048de5e2f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-144a236f295e33301f87ab61 (context), wellbeing-at-work-code-2017/p-8ba9bd9a845325f62f9e11db (cited), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-at-work-code-2017/p-efdb03187bd0ead7ffdbcadf (context), wellbeing-at-work-code-2017/p-470e9596c02fe07d0ae70c60 (cited), wellbeing-at-work-code-2017/p-70ea019241d36a0431a38850 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a379293f-ffd8-4649-b5c4-3ed21dca312f","kind":"obligation","title":"Fall-arrest PPE: only a full-body harness may be used in a fall-arrest system; safety belts and sit harnesses only for work positioning; the harness is connected to a sufficiently strong and stable anchor so that the fall height is as small as possible, with clearance below set from the manufacturer's instructions; belts, harnesses, ropes and straps are made of synthetic fibres and may not be used in atmospheres above 70 degrees C, unless the PPE is specifically intended for higher temperatures (Codex art. IX.2-25)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"alleen een harnasgordel mag worden gebruikt in een valbeveiligingssysteem;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de veiligheidsgordels en de zitgordels mogen uitsluitend worden gebruikt als positioneermiddel op de werkpost;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"moet zodanig zijn dat de valhoogte van de werknemer zo klein mogelijk is;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"moet bepaald worden op basis van de gegevens vermeld in de gebruiksaanwijzing van de fabrikant van de verschillende componenten van het gebruikte valbeveiligingssysteem;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"het verankeringspunt moet voldoende stevig en stabiel zijn;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"Het gebruik van dergelijke uitrusting is verboden in atmosferen waarvan de temperatuur 70"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"De bepalingen van dit punt zijn niet van toepassing op de PBM die specifiek bestemd zijn om te worden gebruikt bij hogere temperaturen."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de harnasgordels moeten, gewoonlijk via een buigzame vanglijn met beperkte lengte, verbonden worden met hetzij een verankeringspunt, hetzij een bevestigingssysteem dat vastgehecht is aan"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de veiligheidsgordels of harnassen, evenals de touwen en de singels zijn vervaardigd uit synthetische vezels."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-470e9596c02fe07d0ae70c60","quote":"waakt de werkgever erover dat de werknemers dit PBM daadwerkelijk en juist gebruiken"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer that makes PPE against falls available (art. IX.2-25 sets the conditions the PPE must meet; under art. IX.2-17 the employer sees to it that workers actually and correctly use PPE made available). Workers are the users.","evidenceIds":["e1","e10"]},"action":{"text":"Use only a full-body harness in a fall-arrest system; belts and sit harnesses only for work positioning; connect the harness, usually via a flexible limited-length lanyard, to an anchor or anchoring system so the fall height is minimal; set the minimum clearance below the user from the manufacturer's instructions; use sufficiently strong and stable anchors; ensure belts, harnesses, ropes and straps are made of synthetic fibres and are not used in atmospheres above 70 degrees C.","evidenceIds":["e1","e2","e8","e3","e4","e5","e9","e6"]},"exceptions":[{"text":"Point 7 as a whole (the synthetic-fibre requirement and the 70 degrees C ban) does not apply to PPE specifically intended for use at higher temperatures ('de bepalingen van dit punt').","evidenceIds":["e7"]}],"quantities":[{"text":"Belts, harnesses, ropes and straps of point 7 are banned in atmospheres whose temperature exceeds ('overschrijdt') 70 degrees C; 70 degrees C itself is not above the limit (the quote stops before the replacement character for the degree sign).","evidenceIds":["e6"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-8ba9bd9a845325f62f9e11db.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Actor context: art. IX.2-17 (p-470e9596c02fe07d0ae70c60). Worker duties to use PPE come from art. IX.2-22 and are not part of this record.","LR5 improvement 2026-12-12: two blind Opus initial reviews (run-lr5-opus-w4-c10d-a and -b) found that point 7 was misread: it first requires belts, harnesses, ropes and straps to be made of synthetic fibres, and its exception covers the whole point, not only the temperature ban. The synthetic-fibre requirement was added with a quote, the exception was widened to point 7 as a whole, the 70 degrees C ban was added to the action and the actor was corrected to the employer with art. IX.2-17.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-25, Art. IX.2-17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a70cddcd-ba21-47a9-944f-627c4af862df

- inputSha256: `2cac7d063d6e4c6daa90768f492737084f99ba7b0e5a80594b3cc61ec6b086a2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-dbf52ac6ceec704ed159a042 (context), wellbeing-at-work-code-2017/p-e70a1865380e215119dee0af (cited), wellbeing-at-work-code-2017/p-dfb9ab5a79c742c3ac01f163 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a70cddcd-ba21-47a9-944f-627c4af862df","kind":"obligation","title":"Code on well-being at work art. VII.1-76: an employer whose workers are or may be exposed to biological agents through their work immediately informs the local TWW directorate of any accident or incident that may have released a biological agent able to cause infection or serious disease in humans; for activities with only possible unintentional exposure the duty applies unless the risk assessment shows it is not necessary (art. VII.1-18)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e70a1865380e215119dee0af","quote":"De werkgever moet de plaatselijke directie TWW onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens en dat een infectie of ernstige ziekte bij de mens kan veroorzaken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in vuilverwerkingsbedrijven;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in installaties voor de zuivering van afvalwater."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An employer within the scope of Codex book VII, title 1: work in which workers are or may be exposed to biological agents as a result of their work.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the local TWW directorate (well-being at work inspection) of the accident or incident.","evidenceIds":["e1"]},"conditions":[{"text":"An accident or incident has possibly led to the release of a biological agent that can cause infection or serious disease in humans; an incident without such a possible release does not trigger the duty.","evidenceIds":["e1"]}],"exceptions":[{"text":"Activities whose risk analysis shows no deliberate intention to work with or use a biological agent but possible unintentional exposure of the workers (indicative list in art. VII.1-18, second paragraph, including work in waste-processing undertakings and in waste-water treatment installations): art. VII.1-18 (version in force from 31 October 2024) applies arts. VII.1-33 to VII.1-81, including this art. VII.1-76, unless the risk assessment shows that this is not necessary.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Immediately.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e; passages: p-e70a1865380e215119dee0af (art. VII.1-76), p-5a8148887b3828d1b19372f6 (art. VII.1-1, scope), p-4a7c418b2750113797b2d824 (art. VII.1-10).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 15 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VII.1-10 requires the name list of workers exposed to group 3 or 4 agents in activities under art. VII.1-4 to mention, where applicable, the accidents or incidents of art. VII.1-76; that list duty is not modelled here. The form and content of the notice to the local directorate are not set by art. VII.1-76.","Flie must not send such notices.","LR5 improvement 2026-12-15: split from the compound record lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled two duties with different triggers and recipients; this record states the immediate incident notice (art. VII.1-76). Quotations re-checked against the archived text. The original keeps its text and history.","Art. VII.1-17 requires good occupational safety and hygiene practice where the risk analysis links the exposure only to a group 1 agent without identifiable health risk (passage p-ee077b1b70ee34f7e9520e45); whether that displaces art. VII.1-76 is not stated there and is left unknown.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final review run-lr5-opus-w5-abe9-fin-a (EXCEPTIONS, MAJOR), added the art. VII.1-18 risk-assessment exception for activities with possible unintentional exposure (passage p-edf28d32bf0df7f72e2dab72, in force 31 October 2024) and cited art. VII.1-17 (passage p-ee077b1b70ee34f7e9520e45).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e","evidenceIds":["e1"],"note":"Atomic successor: immediate notice of a possible release of a biological agent (Codex art. VII.1-76)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-18, Art. VII.1-76, Art. VII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3

- inputSha256: `15542fc1c9d1f3548bc2b1eb00e3ebf375cc90508f3a6f460f55dffd7a9a270b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-291d6718ae798568b4910b4a (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (cited), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3","kind":"obligation","title":"Every worker at a display-screen workstation must receive training on how to use it before starting and whenever its organisation is substantially changed, and workers must receive all information on well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5; driver positions, transport and public systems, portable systems not used continuously at a workstation and small displays are excluded (Codex arts. VIII.2-1 and VIII.2-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers at display-screen workstations (reading: art. VIII.2-4 is worded passively and does not name the duty-holder; the employer is read as responsible, as under the general training and information duties of arts. I.2-21 and I.2-16 it refers to).","evidenceIds":["e1","e8"]},"action":{"text":"Give every worker prior training on how to use the display-screen workstation, and again whenever its organisation is substantially changed; give the workers all information on everything related to well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5.","evidenceIds":["e8","e9"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Training before use and each time the organisation of the workstation is substantially changed.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Applies to every worker at a screen workstation, not only habitual users; without prejudice to arts. I.2-21 (training) and I.2-16 (information).","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from the compound record lk-2c409d65-3142-4f92-b187-385ab3dc5d0c, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c409d65-3142-4f92-b187-385ab3dc5d0c","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-4, Art. VIII.1-6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aafab867-67d1-4e92-8ab2-5604599019f0

- inputSha256: `fe4f88470743a6c76932450cc9e59d3e398994fe93a93dbceb3c95e8218c1a6b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (context), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aafab867-67d1-4e92-8ab2-5604599019f0","kind":"obligation","title":"To establish that a chemical-agent limit value is exceeded, the official in charge of supervision must use the lower limit of the confidence interval (measurement uncertainty subtracted from the result) (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"meetonzekerheid afgetrokken van het meetresultaat"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"The official in charge of supervision ('de met toezicht belaste ambtenaar'), not the employer.","evidenceIds":["e1"]},"action":{"text":"Use the lower limit of the confidence interval (the measurement uncertainty subtracted from the measurement result) to establish an exceedance of the limit value.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where an exceedance of the limit value is to be established by the supervising official.","evidenceIds":["e1"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e3"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Addressed to the supervising official; it imposes nothing on the employer. Reading for Flie: a result whose lower confidence limit stays at or below the limit value is not established by this rule as an exceedance, but that does not show compliance (the employer's proof uses the upper limit, a separate record).","Which officials are 'in charge of supervision' is not defined in the annex and was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abfaf23c-446e-45a4-973e-e171f0f89b20

- inputSha256: `9674fd7b240326e8a706e7f33f40057fcdae38f1dc1c0e452ab2b0fbb70a9379`
- dependencyDigests: `{"lk-92ff03ca-5948-4b56-991a-df9ad8c525c9": "ae4da76cfb3e1fba864d8a4e28e2228f7d24f8139038c27c7c9262491340fcb3"}`
- passages: wellbeing-at-work-code-2017/p-a5fd3ec382825d0f223e9879 (context), wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (cited), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abfaf23c-446e-45a4-973e-e171f0f89b20","kind":"obligation","title":"Codex on well-being at work art. VI.1-48, § 2: where the assessment shows that a chemical-agent limit value is not complied with, the causes of the exceedance are identified without delay, measures to improve the situation are carried out immediately, and the situation is then reassessed","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Blijkt uit de beoordeling dat een grenswaarde niet wordt nageleefd, dan :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"moeten de oorzaken van de overschrijding onverwijld worden vastgesteld en dienen er onmiddellijk maatregelen te worden uitgevoerd om verbetering te brengen in de situatie;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"moet de situatie vervolgens opnieuw worden beoordeeld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer (the article is worded impersonally).","evidenceIds":["e1"]},"action":{"text":"Identify the causes of the exceedance without delay, carry out measures immediately to improve the situation, and then reassess the situation.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The assessment under arts. VI.1-47 and VI.1-48, § 1 shows that a limit value is not complied with.","evidenceIds":["e1"]}],"timing":[{"text":"Causes identified without delay ('onverwijld'); measures carried out immediately ('onmiddellijk'); reassessment afterwards.","evidenceIds":["e2","e3"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e1"],"note":"Atomic successor: the exceedance follow-up of art. VI.1-48, § 2."},{"type":"DEPENDS_ON","target":"lk-92ff03ca-5948-4b56-991a-df9ad8c525c9","evidenceIds":["e1"],"note":"Triggered by the result of the assessment recorded in the target ('Blijkt uit de beoordeling')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-48."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d

- inputSha256: `cbb170323ac44f4fa9ae60a0692ce0271b2ddf143acc4a17ce0276e9a6e307c1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (cited), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d","kind":"prohibition","title":"A worker who comes near moving work equipment, or moving parts of work equipment, that present a danger must not wear loose-hanging work clothing (Codex arts. IX.3-1 and IX.3-2 § 1, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The worker who comes near moving work equipment or moving parts of work equipment that present a danger.","evidenceIds":["e1"]},"action":{"text":"Not wear loose-hanging work clothing.","evidenceIds":["e1"]},"conditions":[{"text":"Work clothing within Book IX title 3: clothing worn during normal activities that are soiling and carry no risks requiring protective clothing. Clothing meant to protect against risks, whether or not it also protects against soiling, is PPE governed by title 2 of Book IX; a uniform or standardised clothing prescribed by royal decree or a generally binding collective agreement is not work clothing unless it is also meant to keep the worker clean (art. IX.3-1).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Art. IX.3-1, which sets the meaning of work clothing, was replaced by the royal decree of 11 June 2023, in force 1 August 2023; the archived text marks no amendment of this paragraph.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The text addresses the worker; whether and how the employer must enforce it is not stated in this article and is not modelled. Whether loose PPE near moving equipment is regulated elsewhere was not checked.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-e27e32ef-d8a4-48d7-ad97-669173a34162, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the requirements on the work clothing provided by the employer with the separate prohibition, addressed to the worker, on wearing loose work clothing near moving dangerous equipment; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e27e32ef-d8a4-48d7-ad97-669173a34162","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.3-1, Art. IX.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a

- inputSha256: `3a856fb297771f27c1d267fd62c43157da335c78ec4f6ebb5be8bf73601e0b6d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8ba9bd9a845325f62f9e11db (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (cited), wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a","kind":"obligation","title":"Fall-arrest PPE must be examined by an approved external technical inspection service (EDTC) for lifting equipment: after every arrested fall when permanently fixed, and at least every twelve months and after every arrested fall when not permanently fixed; the EDTC report states that equipment without sufficient safety guarantees must be taken out of service, and the employer keeps it available to the inspector (Codex art. IX.2-26)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use PPE against falls; the approved external technical inspection service (EDTC) for lifting equipment.","evidenceIds":["e1"]},"action":{"text":"Have fall-arrest PPE examined by an EDTC approved for lifting equipment, following the manufacturer's inspection instructions; the EDTC reports its findings, stating that any equipment no longer offering sufficient safety guarantees must be taken out of service; the employer keeps the report available to the inspector.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"This is in addition to the check at each use required by art. IX.2-21.","evidenceIds":["e7"]}],"timing":[{"text":"Permanently fixed fall-arrest PPE: each time it has arrested a fall.","evidenceIds":["e2"]},{"text":"Not permanently fixed: at least every twelve months and each time it has arrested a fall.","evidenceIds":["e3"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-734670898330594a72b68665.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. IX.2-21 (check at each use) was not read. Flie could track a 12-month due date per harness and a forced inspection after a recorded fall as company data; it cannot confirm an EDTC inspection took place.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41

- inputSha256: `52fc60833d787537fd16b3225c0781a6baae3eefe32368a8af6b6a546e415808`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (context), wellbeing-at-work-code-2017/p-13d6e78420fd594f5ab08b8f (cited), wellbeing-at-work-code-2017/p-549a28a96db16f0ad9222642 (cited), wellbeing-at-work-code-2017/p-c67734b92a2295b1995341e0 (cited), wellbeing-at-work-code-2017/p-2bc10ead59aab953bb2db727 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41","kind":"prohibition","title":"Codex on well-being at work arts. VI.1-29 to VI.1-31: producing, manufacturing or using the chemical agents and activities listed in annex VI.1-3 is forbidden to the extent stated there; the Minister may grant individual, conditionally transferable derogations only for scientific research and testing, removal of the agents present as by-products or waste, or production and use as intermediates (exposure being prevented, in particular by a closed system); the employer's request to the HUA directorate gives reasons, annual quantities, processes, workers concerned, precautions and the advice of the Committee and prevention adviser","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-13d6e78420fd594f5ab08b8f","quote":"zijn het produceren, vervaardigen of gebruiken op het werk van de in bijlage VI.1-3 vermelde chemische agentia, alsmede de aldaar vermelde werkzaamheden, verboden voor zover aangegeven in genoemde bijlage."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"De Minister kan afwijkingen van het in artikel VI.1-29 bedoelde verbod toestaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"voor werkzaamheden die gericht zijn op de verwijdering van de chemische agentia die aanwezig zijn in de vorm van bijproducten of afvalproducten;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"wanneer het gaat om louter wetenschappelijk onderzoek en beproeving, met inbegrip van analyse;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"De vergunningen tot afwijkingen van het verbod worden individueel verleend"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c67734b92a2295b1995341e0","quote":"dient de werkgever de volgende gegevens aan de algemene directie HUA te bezorgen"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c67734b92a2295b1995341e0","quote":"het advies van het Comit"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"voor de productie van de in artikel VI.1-29 bedoelde chemische agentia voor gebruik als tussenproducten, en voor zodanig gebruik."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"mits de werkgever de in het derde lid bedoelde maatregelen treft"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"De blootstelling van werknemers aan de in artikel VI.1-29 bedoelde chemische agentia moet worden voorkomen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"gesloten systeem te laten plaatsvinden"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"zijn slechts overdraagbaar onder volgende voorwaarden"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"de gebruiksomstandigheden blijven onveranderd;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549a28a96db16f0ad9222642","quote":"het gunstig advies van de met het toezicht belaste ambtenaar."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c67734b92a2295b1995341e0","quote":"de reden voor het verzoek om afwijking;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c67734b92a2295b1995341e0","quote":"de per jaar te gebruiken hoeveelheden van het chemische agens;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c67734b92a2295b1995341e0","quote":"het aantal werknemers dat waarschijnlijk betrokken is;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer.","evidenceIds":["e1"]},"action":{"text":"Do not produce, manufacture or use the agents or carry out the activities listed in annex VI.1-3.","evidenceIds":["e1"]},"conditions":[{"text":"The request goes to the HUA directorate with reasons, quantities, processes, workers, precautions and the advice of the Committee and the prevention adviser.","evidenceIds":["e6","e7","e15","e16","e17"]},{"text":"A derogation is granted only if the employer prevents workers' exposure to the agents, in particular by producing them and using them as early as possible as intermediates in one closed system.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Ministerial derogation (a power of the Minister, 'kan') for scientific research and testing, removal of the agents as by-products or waste, or production and use as intermediates; derogations are individual and transferable only if the conditions of use stay the same, the transfer is notified to the Minister with the Committee's and the prevention adviser's advice, and the inspector gives a favourable advice.","evidenceIds":["e2","e4","e3","e8","e5","e12","e13","e14"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-13d6e78420fd594f5ab08b8f, p-549a28a96db16f0ad9222642, p-c67734b92a2295b1995341e0.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Annex VI.1-3 (the list of prohibited agents) was not read; which agents are covered is not established here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-29, Art. VI.1-30, Art. VI.1-31."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b95e4f7d-7447-467b-873b-c627c06f1e2a

- inputSha256: `831a4e86aead3186230f8f668cd5bbc661658af56539790bde89993651830437`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context), wellbeing-at-work-code-2017/p-313c70db84f1b5c0babc80f6 (cited), wellbeing-at-work-code-2017/p-3d318244f777fa2aef748ae0 (context), wellbeing-at-work-code-2017/p-9c4ca5166393446c3050cd98 (context), wellbeing-at-work-code-2017/p-db5bac49b398a531c9c2a9ab (cited), wellbeing-at-work-code-2017/p-b7d52d6c3f2196fd1b1a04df (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (cited), fps-asbestos-faq/p-b14af07954ba181225daf47c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b95e4f7d-7447-467b-873b-c627c06f1e2a","kind":"obligation","title":"Codex on well-being at work art. VI.3-45 (amended from 22 December 2025), in chapter IX (repair or maintenance work where the asbestos limit value is expected to be possibly exceeded despite all possible preventive technical measures, art. VI.3-41): the employer prevents fibres from spreading outside the workplaces and, for work in an enclosed space, makes the space airtight and mechanically ventilated by extraction; workplaces are kept clean and free of asbestos waste; the FAQ (guidance) notes this is not the same as a hermetically sealed zone for removal","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db5bac49b398a531c9c2a9ab","quote":"Hij treft maatregelen om te voorkomen dat vezels afkomstig van asbest of asbesthoudende materialen zich buiten de arbeidsplaatsen waar de activiteiten plaatsvinden verspreiden [1 en dat, bij werkzaamheden die in afgesloten ruimten worden verricht, de afgesloten ruimte luchtdicht wordt gemaakt en mechanisch geventileerd door extractie]1."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db5bac49b398a531c9c2a9ab","quote":"De arbeidsplaatsen worden net gehouden, vrij van enig afval van asbesthoudend materiaal."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db5bac49b398a531c9c2a9ab","quote":"(1)<KB 2025-12-19/29, art. 24, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie."},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db5bac49b398a531c9c2a9ab","quote":"<KB 2025-12-19/29, art. 24, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer carrying out work such as repair or maintenance where, despite all possible preventive technical measures to limit the airborne asbestos fibre concentration, the limit value is expected to be possibly exceeded (art. VI.3-41).","evidenceIds":["e1","e2"]},"action":{"text":"Takes measures to prevent fibres from asbestos or asbestos-containing material from spreading outside the workplaces where the activities take place and, for work in an enclosed space, ensures that the space is made airtight and mechanically ventilated by extraction; keeps the workplaces clean and free of any asbestos-containing waste (art. VI.3-45).","evidenceIds":["e2","e3"]},"conditions":[{"text":"The work falls under chapter IX of title 3: work such as repair and maintenance where the limit value is expected to be possibly exceeded despite all possible preventive technical measures (art. VI.3-41). FAQ (guidance): the airtight, extracted enclosed space is not the same as a hermetically sealed zone for asbestos removal, for which title 3 sets a more extensive and technically specific framework.","evidenceIds":["e1","e5","e6"]}],"timing":[{"text":"The words on airtight enclosed spaces with mechanical extraction were inserted by the royal decree of 19 December 2025, art. 24, in force 22 December 2025.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0; Codex passages p-313c70db84f1b5c0babc80f6 (art. VI.3-41) and p-db5bac49b398a531c9c2a9ab (art. VI.3-45); FAQ passage p-ce2aa2877a995d2315826527.","Other chapter IX measures (work plan and advice, arts. VI.3-42 and VI.3-43; protective equipment and measures of art. VI.3-47) are separate records (for example lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc and lk-dae08f54-571d-4a42-8892-524f066133cd). Demolition and removal fall under chapter X, not this record.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: no direct feature; a repair work order where asbestos is recorded could show the requirement to office staff.","LR5 improvement 2026-12-16: new record from the split of lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0 (initial reviews run-lr5-opus-w15-9e77-a f1 and f3, run-lr5-opus-w15-9e77-b f2 and f3): the enclosed-space rule for repair and maintenance now rests on Codex arts. VI.3-41 and VI.3-45.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0","evidenceIds":["e5"],"note":"Atomic successor: the enclosed-space rule for chapter IX repair and maintenance work (Codex art. VI.3-45)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-41, Art. VI.3-45. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef

- inputSha256: `781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e9ca5d8ab29c5cd6d714b4dc (context), wellbeing-at-work-code-2017/p-548874e8b8f10a1e24050a74 (cited), wellbeing-at-work-code-2017/p-191d5f1b7e42eeb66470e1c5 (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","kind":"obligation","title":"Codex art. IX.2-5: the employer determines the conditions under which PPE must be used, in particular wearing time, according to the severity of the risk, the frequency of exposure, the characteristics of each worker's workstation and the effectiveness of the PPE, after asking the advice of the safety prevention adviser and the prevention adviser-occupational physician","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"De werkgever bepaalt de omstandigheden waaronder een PBM gebruikt moet worden, inzonderheid wat betreft de duur van het dragen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"Deze omstandigheden worden bepaald in functie van de ernst van het risico, de frequentie van de blootstelling aan het risico en de kenmerken van de werkpost van iedere werknemer afzonderlijk, alsmede van de doeltreffendheid van het PBM."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"Voor het bepalen van de omstandigheden waaronder een PBM moet worden gebruikt, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"preventieadviseur-arbeidsarts"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Every employer whose workers must use personal protective equipment within art. I.1-4, 27°.","evidenceIds":["e1","e5"]},"action":{"text":"Determines the conditions under which PPE must be used, in particular how long it is worn, according to the severity of the risk, the frequency of exposure to it, the characteristics of each worker's workstation individually and the effectiveness of the PPE, after asking the advice of the safety prevention adviser and of the prevention adviser-occupational physician.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Title IX.2 does not apply to ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, PPE specific to the military, police and public-order staff, PPE of road vehicles, sports equipment, self-defence or deterrent material, and portable devices for detecting and signalling risks and nuisances (art. IX.2-1, as amended by the royal decree of 12 May 2024).","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Split in LR5 from lk-5ee40a18-b906-48e5-ae22-affa9fece317; passages: p-548874e8b8f10a1e24050a74, p-de9c96586444cd9b458b747b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","'preventieadviseur-arbeidsarts' was inserted by the royal decree of 14 May 2019 (in force 21 June 2019) per the Justel footnote.","Portable gas detectors carried on site appear excluded from the PPE title as detection devices; this is the text's list, its practical effect was not analysed.","LR5 improvement 2026-12-12: split from the compound record lk-5ee40a18-b906-48e5-ae22-affa9fece317, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. IX.2-5 duty to set conditions of PPE use. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ee40a18-b906-48e5-ae22-affa9fece317","evidenceIds":["e1"],"note":"Atomic successor: art. IX.2-5 (conditions of PPE use) with the art. IX.2-1 scope exclusions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f

- inputSha256: `47a083dd0e5be97b4f263db307ef5d1e1727ad4122f8a3e945bb8e2094f4f888`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e8b754d48c2aa852b8571177 (context), wellbeing-at-work-code-2017/p-590d811bb7f959bea4015f85 (cited), wellbeing-at-work-code-2017/p-d4c4dcb1394b6e86249d2113 (cited), wellbeing-at-work-code-2017/p-5de9fe4d88a0d065c5d71d32 (cited), wellbeing-at-work-code-2017/p-0792e1ebd0bf8b133f3d053e (cited), wellbeing-at-work-code-2017/p-095414f025812e544cda3f0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f","kind":"obligation","title":"The report of an expert investigating a serious work accident follows the methodology of annex I.6-4: victim identification data appear only in rubric III and nowhere else in the report, causes are classified as primary, secondary and tertiary, the expert keeps to the facts and may not use the analysis to designate culprits, recommendations are split into material and organisational measures in the prevention hierarchy with a cost estimate, and the report may not be disclosed beyond the recipients named by the Welfare Act (Codex annex I.6-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"in de volgorde van de hi"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"The expert who drafts the report on a serious work accident referred to in art. I.6-10 (an external expert registered with the general directorate TWW).","evidenceIds":["e1","e11"]},"action":{"text":"Fill in the report following annex I.6-4: identify victims only in rubric III; describe the accident place (preferably with photos and a sketch); check for earlier similar accidents or incidents; list primary, secondary and tertiary causes; stick to facts without designating culprits; give material and organisational recommendations in the order of the prevention hierarchy of art. I.2-7, with an order-of-magnitude cost estimate; do not disclose the report to third parties other than those named in art. 94quater, 3° of the Welfare Act.","evidenceIds":["e2","e3","e4","e5","e6","e12","e13","e7","e8","e9"]},"timing":[{"text":"The annex heading was replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-590d811bb7f959bea4015f85, p-d4c4dcb1394b6e86249d2113, p-5de9fe4d88a0d065c5d71d32, p-0792e1ebd0bf8b133f3d053e.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Welfare Act arts. 94ter to 94quinquies were not read; arts. I.6-9 and I.6-10 were read in the second-opinion review (the inspector appoints the expert from a list; the expert investigates and reports following annex I.6-4); who must call in an expert and when was not established here. Existing proposition lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2 covers the duty to report and investigate serious accidents. For Flie: an incident record should keep the victim's identity apart from the cause analysis and photos, matching this design.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.6-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-851c9b6bedeeb32014a658dc (context by lk-9f7d6910-cca4-486b-a149-c861c825dd0f)

```text
Art. VI.1-45.De vaststelling van de grenswaarden gebeurt in verhouding tot een bepaalde referentieperiode.
Deze bedraagt 8 uur tenzij anders is bepaald. Als de arbeidsduur minder dan acht uur bedraagt, wordt dit de referentieperiode.
Voor bepaalde agentia kan, bij kortstondige blootstelling, een referentieperiode van 15 minuten worden vastgesteld. In dit geval wordt de grenswaarde "kortetijdswaarde" genoemd.
Als er een kortetijdswaarde is vastgesteld, mogen blootstellingen boven de getalwaarde van de over acht uur gemeten grenswaarde slechts viermaal per dag voorkomen, telkens gedurende een periode van maximaal vijftien minuten. Tussen deze perioden met verhoogde blootstelling moeten minstens zestig minuten verlopen.
Voor sommige agentia kunnen grenswaarden worden vastgesteld met een referentieperiode waarvan de duur verschilt van de hierboven vermelde. Deze referentieperiodes zijn dan expliciet vermeld in bijlage VI.1-1. Voor controlemetingen wordt in dat geval verwezen naar de over die referentieperiode gewogen concentratie.
Wanneer werknemers worden blootgesteld volgens een patroon dat duidelijk afwijkt van het normale (zoals een werkdag van meer dan 8 uur, een werkweek van meer dan 40 uur of een arbeidsweek van meer dan 5 dagen), formuleert de [2 preventieadviseur-arbeidsarts]2 een gemotiveerd voorstel voor de in dat geval te hanteren grenswaarde. Dit voorstel wordt om advies voorgelegd aan het Comit� van de betrokken onderneming en [1 ter beschikking gehouden van de met het toezicht belaste ambtenaren.]1
----------
(1)<KB 2018-02-07/05, art. 8, 003; Inwerkingtreding : 08-03-2018>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b80729a7a7deca2a6847ffdf (cited by lk-9f7d6910-cca4-486b-a149-c861c825dd0f)

```text
Art. VI.1-46. De blootstelling via de ademhaling kan worden beoordeeld door de concentratie van het chemisch agens in de ademzone te meten.
Om technische redenen wordt deze ruimte gedefinieerd als een halve bol met een straal van 30 cm die zich bevindt voor het aangezicht. Het centrum van deze bol ligt op het middelpunt van een lijn die de oren verbindt. De basis van deze halve bol ligt in het vlak van deze lijn, het hoogste punt van het hoofd en het strottenhoofd.
Deze definitie is niet van toepassing wanneer ademhalingsbescherming gebruikt wordt.
```

### wellbeing-at-work-code-2017 p-a5fd3ec382825d0f223e9879 (context by lk-9f7d6910-cca4-486b-a149-c861c825dd0f, lk-abfaf23c-446e-45a4-973e-e171f0f89b20)

```text
Art. VI.1-47. Indien de aanwezigheid van ��n of meer agentia in de vorm van gas, damp of deeltjes in suspensie in de lucht op de arbeidsplaats niet kan worden uitgesloten, moet er een beoordeling van de situatie worden uitgevoerd om vast te stellen of de grenswaarden worden nageleefd.
Bij deze beoordeling moeten er zorgvuldig gegevens worden verzameld over alle factoren die van invloed kunnen zijn op de blootstelling, bijvoorbeeld :
1� de gebruikte of voortgebrachte agentia;
2� de activiteiten, de technische uitrustingen en de fabricageproc�d�s;
3� de verdeling in de tijd en in de ruimte van de concentraties van de agentia.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-9f7d6910-cca4-486b-a149-c861c825dd0f, lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-abfaf23c-446e-45a4-973e-e171f0f89b20, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-9f7d6910-cca4-486b-a149-c861c825dd0f, lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-abfaf23c-446e-45a4-973e-e171f0f89b20, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-9f7d6910-cca4-486b-a149-c861c825dd0f, lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-abfaf23c-446e-45a4-973e-e171f0f89b20, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-2279e403a9e7a055543df986 (cited by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967, lk-abfaf23c-446e-45a4-973e-e171f0f89b20)

```text
Art. VI.1-48. � 1. Een grenswaarde wordt nageleefd indien uit de beoordeling blijkt dat de blootstelling de grenswaarde niet overschrijdt.
Indien de verzamelde gegevens niet volstaan om op betrouwbare wijze vast te stellen of de grenswaarden worden nageleefd, moeten zij worden aangevuld met metingen op de arbeidsplaats.
� 2. Blijkt uit de beoordeling dat een grenswaarde niet wordt nageleefd, dan :
1� moeten de oorzaken van de overschrijding onverwijld worden vastgesteld en dienen er onmiddellijk maatregelen te worden uitgevoerd om verbetering te brengen in de situatie;
2� moet de situatie vervolgens opnieuw worden beoordeeld.
� 3. Indien uit de beoordeling blijkt dat de grenswaarden worden nageleefd, moeten daarna met passende tussenpozen, bepaald in overleg met het Comit� en met de interne of externe dienst, controlemetingen worden verricht.
Hoe dichter de gemeten concentratie bij de grenswaarde ligt, hoe vaker deze controlemetingen plaats moeten hebben.
� 4. Indien uit de beoordeling blijkt dat de grenswaarden, gezien het soort arbeidsproces, op langere termijn worden nageleefd en een ingrijpende wijziging van de omstandigheden op de arbeidsplaats die tot een verandering van de blootstelling van de werknemers zou kunnen leiden, niet werd aangebracht, dan kan de frequentie van de controlemetingen om na te gaan of de grenswaarden worden nageleefd, worden verminderd.
In dit geval dient regelmatig te worden nagegaan of de resultaten van deze beoordeling nog steeds gelden.
De vermindering van de frequentie van de controlemetingen gebeurt volgens de regels vastgesteld in artikel VI.1-18, tweede lid.
```

### wellbeing-at-work-code-2017 p-0ccc508d59411d40ac3c8ec4 (cited by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967, lk-abfaf23c-446e-45a4-973e-e171f0f89b20)

```text
Art. VI.1-49. De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58.
```

### wellbeing-at-work-code-2017 p-16157e435ada219dd264b671 (context by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967)

```text
Art. VI.1-50. Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd.
```

### wellbeing-at-work-code-2017 p-569cee8213d132de67b56346 (context by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967)

```text
Art. VI.1-52. Bij het plannen van metingen dient ervoor gewaakt dat aan de metingen een goede representativiteit wordt verzekerd.
Dit houdt in dat :
1� de productieniveaus, omgevingsfactoren en werkzaamheden niet gemanipuleerd of geoptimaliseerd worden;
2� de monsternemingen willekeurig worden gespreid over een voldoende aantal dagen om rekening te houden met de fluctuaties volgens de verschillende productiecycli en seizoenen.
Indien om praktische redenen de bepalingen van bovenvermelde twee punten niet kunnen worden nageleefd, dient er rekening mee gehouden te worden dat de re�le situatie op significante wijze kan afwijken van het verkregen resultaat.
```

### wellbeing-at-work-code-2017 p-4286c416c1d5d3edde8a8094 (cited by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967)

```text
Art. VI.1-53. De persoon die de monsterneming verricht, heeft hiertoe een specifieke opleiding gekregen en beschikt over de vereiste kwalificaties om deze te verrichten. Daarenboven beschikt hij over schriftelijke instructies met betrekking tot de wijze waarop de ingezette apparatuur moet worden gebruikt. Hij is tevens op de hoogte van de mogelijkheden en beperkingen van de gebruikte techniek.
Bij een actieve monsterneming die het gebruik van pompen inhoudt, gelden de voorschriften opgenomen in bijlage VI.1-1, C.
De nodige maatregelen worden genomen om de monsters veilig en zonder risico voor contaminatie te vervoeren en te bewaren.
De gegevens die nodig zijn voor een correcte uitvoering van de analyse worden genoteerd door de persoon die instaat voor de monsterneming en worden aan het laboratorium overgemaakt.
Over deze aangelegenheid vindt vooraf overleg plaats met het laboratorium. Deze gegevens worden opgenomen in de instructies voor de persoon die de monsters neemt.
```

### wellbeing-at-work-code-2017 p-5edd7569f3d51fad28102f89 (context by lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967)

```text
Art. VI.1-54. Tijdens de monsterneming worden de gegevens genoteerd, die nodig zijn voor de verslaggeving over de meting en voor de beoordeling van de representativiteit van de monsterneming. Deze gegevens worden gedurende minstens vijf jaar bewaard.
```

### wellbeing-at-work-code-2017 p-144a236f295e33301f87ab61 (context by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-24. De werkgever zorgt voor een opleiding en organiseert, in voorkomend geval, een trainingscursus voor het gebruik van de PBM.
HOOFDSTUK II. - Specifieke bepalingen betreffende de PBM tegen het vallen
```

### wellbeing-at-work-code-2017 p-8ba9bd9a845325f62f9e11db (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a)

```text
Art. IX.2-25. De PBM tegen het vallen moeten aan de volgende voorwaarden voldoen:
1� alleen een harnasgordel mag worden gebruikt in een valbeveiligingssysteem;
2� de veiligheidsgordels en de zitgordels mogen uitsluitend worden gebruikt als positioneermiddel op de werkpost;
3� de harnasgordels moeten, gewoonlijk via een buigzame vanglijn met beperkte lengte, verbonden worden met hetzij een verankeringspunt, hetzij een bevestigingssysteem dat vastgehecht is aan ��n of meerdere verankeringspunten;
4� de verbinding tussen het bevestigingselement van het harnas en het verankeringspunt of het bevestigingssysteem moet zodanig zijn dat de valhoogte van de werknemer zo klein mogelijk is;
5� de minimale speling onder de gebruiker, ten opzichte van het opvangvlak of eender welke hindernis die van aard is een vallende persoon te verwonden, moet bepaald worden op basis van de gegevens vermeld in de gebruiksaanwijzing van de fabrikant van de verschillende componenten van het gebruikte valbeveiligingssysteem;
6� het verankeringspunt moet voldoende stevig en stabiel zijn;
7� de veiligheidsgordels of harnassen, evenals de touwen en de singels zijn vervaardigd uit synthetische vezels. Het gebruik van dergelijke uitrusting is verboden in atmosferen waarvan de temperatuur 70 � C overschrijdt. De bepalingen van dit punt zijn niet van toepassing op de PBM die specifiek bestemd zijn om te worden gebruikt bij hogere temperaturen.
```

### wellbeing-at-work-code-2017 p-734670898330594a72b68665 (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a)

```text
Art. IX.2-26. � 1. Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik, zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:
1� wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;
2� wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit.
Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM.
� 2. De EDTC stelt een verslag op van zijn vaststellingen.
Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld.
� 3. De werkgever houdt het in � 2 vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar.
TITEL 3. - WERKKLEDIJ
HOOFDSTUK I. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-efdb03187bd0ead7ffdbcadf (context by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-16. De PBM mogen slechts worden gebruikt voor het doel waarvoor zij zijn bestemd.
```

### wellbeing-at-work-code-2017 p-470e9596c02fe07d0ae70c60 (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-17.De PBM worden gebruikt overeenkomstig de gebruiksaanwijzing van de fabrikant.
Telkens een PBM ter beschikking wordt gesteld, waakt de werkgever erover dat de werknemers dit PBM daadwerkelijk en juist gebruiken, inzonderheid rekening houdend met de instructies bedoeld in artikel IX.2-23.
[1 De werkgever waakt erover dat tijdens alle fasen van het gebruik van het PBM de juiste procedure wordt gebruikt om de blootstelling aan de risico's zo veel mogelijk te vermijden.]1
----------
(1)<KB 2021-10-17/05, art. 3, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-70ea019241d36a0431a38850 (context by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-18. In geen geval mogen de werknemers de bij deze titel voorgeschreven PBM met zich mee naar huis nemen.
Die beschermingsmiddelen moeten in de onderneming, dienst, inrichting of werf waar zij worden gebruikt, blijven of er na de werkdag teruggebracht worden.
De bepalingen van dit artikel zijn evenwel niet van toepassing op de werknemers die deel uitmaken van reizende ploegen of die tewerkgesteld zijn op plaatsen die ver gelegen zijn van de ondernemingen, diensten of inrichtingen waaraan zij verbonden zijn, en die daardoor niet regelmatig terugkomen op deze plaatsen na hun arbeidsdag, voor zover de arbeid die deze werknemers verrichten geen risico op besmetting of infectie met zich meebrengt.
```

### wellbeing-at-work-code-2017 p-dbf52ac6ceec704ed159a042 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-75.Onverminderd de bepalingen van artikel VII.1-9 verstrekt de werkgever, indien uit de resultaten van de risicoanalyse blijkt dat er een risico voor [2 het welzijn]2 van de werknemers bestaat, desgevraagd de volgende relevante gegevens schriftelijk aan de met het toezicht belaste ambtenaar:
1� de werkzaamheden waarbij de werknemers aan biologische agentia zijn of mogelijk zijn blootgesteld;
2� het aantal blootgestelde werknemers;
3� de naam van de bevoegde preventieadviseur en de naam van de [1 preventieadviseur-arbeidsarts]1;
4� de getroffen preventieve en beschermende maatregelen, inclusief arbeidsproc�d�s en werkmethoden;
5� een noodplan voor de bescherming van de werknemers tegen blootstelling aan een biologisch agens van groep 3 of groep 4 in geval van een falende fysieke omhulling.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e70a1865380e215119dee0af (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-76. De werkgever moet de plaatselijke directie TWW onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens en dat een infectie of ernstige ziekte bij de mens kan veroorzaken.
```

### wellbeing-at-work-code-2017 p-dfb9ab5a79c742c3ac01f163 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-77. De werkgever meldt vooraf aan de algemene directie TWW, het gebruik, voor de eerste maal, van:
1� biologische agentia van groep 2;
2� biologische agentia van groep 3;
3� biologische agentia van groep 4.
Deze kennisgeving vindt ten minste dertig dagen v��r de aanvang van de werkzaamheden plaats.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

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

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-18.[1 Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid, is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is.]1
De in het eerste lid bedoelde werkzaamheden zijn inzonderheid:
1� werk in de voedingsindustrie;
2� werk in de landbouw;
3� werkzaamheden waarbij sprake is van contact met dieren of producten van dierlijke oorsprong;
4� werk in de gezondheidszorg, met inbegrip van werk in isolatie- en post-mortem-eenheden;
5� werk in klinische, veterinaire en diagnoselaboratoria, met uitsluiting van microbiologische diagnoselaboratoria;
6� werkzaamheden in diensten voor sociale hulp, noodhulp en in strafinrichtingen;
7� werk in vuilverwerkingsbedrijven;
8� werk in installaties voor de zuivering van afvalwater.
----------
(1)<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.1-5. [1 Onverminderd de artikelen I.2-16 tot I.2-21, draagt de werkgever er zorg voor dat de werknemers en het Comit� informatie en een passende opleiding ontvangen inzake de musculoskeletale risico's op het werk, in het bijzonder betreffende:
1� de aard van de risico's en de biomechanische en andere risicofactoren zoals bedoeld in artikel VIII.1-1, evenals de mogelijke gevolgen voor de gezondheid, zoals MSA;
2� de getroffen preventiemaatregelen en de passende werkmethodes, evenals de wijze waarop deze worden toegepast;
3� de rol van de hi�rarchische lijn bij de toepassing en opvolging van de preventiemaatregelen;
4� het gezondheidstoezicht;
5� de werkwijze voor de opsporing en de melding van MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk III. [1 Gezondheidstoezicht]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.1-6. [1 De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico's op het werk zoals bedoeld in artikel I.4-1, � 2, 3�, b) te onderwerpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
TITEL 2. - BEELDSCHERMEN
Art.VIII.2-1 . � 1. Deze titel is van toepassing op de werkposten uitgerust met beeldschermen.
� 2. Deze titel is niet van toepassing op :
1� bestuurdersplaatsen op voertuigen of machines;
2� computersystemen in transportmiddelen;
3� computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;
4� zogenaamde "draagbare" systemen die niet aanhoudend worden gebruikt op een werkpost;
5� rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;
6� conventionele schrijfmachines met leesvenster.
```

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-291d6718ae798568b4910b4a (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.2-3.� 1. Onverminderd de bepalingen van boek I, titel 2, is de werkgever ertoe gehouden :
1� minstens om de vijf jaar een risicoanalyse te maken op het niveau van elke groep van beeldschermwerkposten en op het niveau van het individu om de risico's inzake welzijn te evalueren die voor de werknemers voortvloeien uit het werken met een beeldscherm, met name inzake de eventuele risico's voor het gezichtsvermogen en de problemen van lichamelijke en geestelijke belasting;
2� passende maatregelen te nemen op grond van de in 1� bedoelde risicoanalyse, teneinde de aldus vastgestelde risico's te voorkomen of te verhelpen, rekening houdend met de samenvoeging of de combinatie van de gevolgen ervan.
� 2. De risicoanalyse bedoeld in � 1, 1� wordt indien nodig aangevuld met een bevraging van de werknemers of met een ander instrument dat peilt naar de werkomstandigheden en/of eventuele gezondheidsproblemen gerelateerd aan het werken met een beeldscherm, uit te voeren onder de verantwoordelijkheid van de [1 preventieadviseur-arbeidsarts]1.
De collectieve resultaten hiervan worden door de [1 preventieadviseur-arbeidsarts]1 overgemaakt aan de werkgever en binnen de twee maanden na de overmaking voorgelegd aan het Comit�.
� 3. Na advies van de [1 preventieadviseur-arbeidsarts]1 en van het Comit� stelt de werkgever de maatregelen vast die nodig zijn om de activiteit van de werknemer zodanig te organiseren dat de dagelijkse werktijd met een beeldscherm op gezette tijden wordt onderbroken door rustpauzes of andersoortige activiteiten, waardoor de belasting van het werken met een beeldscherm wordt verlicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-86aed881f92d52ad031b329a (context by lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
NBN EN 45544-1 tot en met NBN EN 45544-4 Directe meting met elektrische apparatuur; 4 delen
C. Gebruik van pompen
Het debiet van de pompen wordt v��r de monsterneming geijkt en erna gecontroleerd, bij voorkeur met een zeepvliesmeter of een ander toestel waarbij de herleidbaarheid tot een nationale of internationale standaard kan worden aangetoond.
Bij de ijking en de controle van de pompen wordt een filterhouder, met een filter, die representatief is voor de filter gebruikt voor de monsterneming, in serie geplaatst met een debietmeter. De lengte en de diameter van de leidingen zijn van dezelfde grootteorde als die van de leidingen gebruikt voor de monsterneming.
Het debiet wordt bepaald aan de hand van minstens zes waarnemingen. De relatieve standaardafwijking voor deze reeks waarnemingen mag ten hoogste 2,5% bedragen, of minder naargelang de specificaties van de pomp.
Het verschil tussen het rekenkundig gemiddelde van de reeks waarnemingen v��r de monsterneming en die erna mag ten hoogste 5% bedragen, of minder naargelang de specificaties van de pomp.
De gebruikte apparatuur moet toelaten na te gaan of voldaan is aan de hierboven gestelde eisen.
Het voor de berekeningen gebruikte debiet is het rekenkundige gemiddelde van het debiet voor en na de monsterneming.
Wanneer voor de ijking gebruik wordt gemaakt van andere toestellen dan zeepvliesmeters moeten evaluatiecriteria vastgelegd worden die toelaten de variabiliteit op korte termijn (equivalent met de standaardafwijking) en de variabiliteit op lange termijn (equivalent met het verschil in debiet voor en na de monsterneming) te beoordelen.
Wanneer er belangrijke verschillen in temperatuur en/of druk zijn tussen de omstandigheden van de ijking en de monsterneming, dient, bij gebruik van een rotameter, een correctie uitgevoerd te worden volgens de formule:
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2026, p. 30022)
waarin: Qre�el het re�le debiet is; Qijking het debiet van de ijking; pijk en Tijk respectievelijk de atmosferische druk en temperatuur tijdens de ijking, pmon en Tmon respectievelijk de atmosferische druk en temperatuur tijdens de monsterneming.
In de praktijk zal slechts een correctie voor de temperatuur moeten uitgevoerd worden, tenzij extreme drukverschillen zouden optreden (extreme onderdruk of grote hoogteverschillen).
D. Inhoud van het meetverslag
Het meetverslag bevat:
1� een bondige beschrijving van het principe van de methode, met eventueel een verwijzing naar de procedure;
2� de naam en de kwalificatie van de persoon die de monsters heeft genomen en aan het laboratorium heeft toevertrouwd;
3� de datum, en het begin- en eindtijdstip van de monsterneming;
4� in het geval van een persoonlijke monsterneming, de functie van de bemonsterde werknemer en zijn activiteit tijdens de monsterneming;
5� in het geval van stationaire monsterneming, de plaats van monsterneming;
```

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (cited by lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
6� indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;
7� een beschrijving van de omstandigheden waarin de monsterneming is verricht;
8� een bondige beschrijving van de monsternemingsapparatuur;
9� het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;
10� het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval. De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken. Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken (meetonzekerheid afgetrokken van het meetresultaat).
11� eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten.]1
----------
(1)<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (context by lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
Art. NVI.1-2.[1 BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 25 MEI 2026 TOT WIJZIGING VAN TITEL 1 BETREFFENDE CHEMISCHE AGENTIA EN TITEL 2 BETREFFENDE KANKERVERWEKKENDE, MUTAGENE EN REPROTOXISCHE AGENTIA EN AGENTIA MET HORMOONONTREGELENDE EIGENSCHAPPEN VAN BOEK VI VAN DE CODEX OVER HET WELZIJN OP HET WERK
"BIJLAGE VI.1-2
Bindende biologische grenswaarden en maatregelen voor gezondheidstoezicht
1� Lood en de anorganische verbindingen daarvan
a) Biomonitoring omvat meting van het bloedloodgehalte (PbB) aan de hand van absorptiespectrometrie of een methode die gelijkwaardige resultaten oplevert.
Tot en met 31 december 2028 is de bindende biologische grenswaarde 30 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 30 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 70 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 30 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
Vanaf 1 januari 2029 is de bindende biologische grenswaarde 15 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 15 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 30 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 15 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
b) Gezondheidstoezicht wordt uitgeoefend in de volgende gevallen:
- wanneer de blootstelling aan loodconcentratie in de lucht groter is dan 0,015 mg/m3, berekend als een tijdgewogen gemiddelde over 40 uur per week;
- wanneer een bloedloodgehalte van meer dan 9 �g Pb/100 ml bloed wordt gemeten bij individuele werknemers;
- bij werkneemsters in de vruchtbare leeftijd.
(*) Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd niet hoger is dan de biologische richtwaarde van 4,5 �g Pb/100ml bloed. Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:
1� neemt de werkgever passende technische, organisatorische en hygi�nische maatregelen om ervoor te zorgen dat het loodgehalte in het bloed bij deze werkneemsters daalt en
2� kan de arbeidsarts voorstellen om de frequentie van het gezondheidstoezicht voor deze werkneemsters te verhogen, en
3� informeert de arbeidsarts de werkneemster hierover, en vraagt hij haar toestemming om deze informatie, met inbegrip van een toelichting over de mogelijke gevolgen, aan haar behandelend arts te bezorgen.]1
----------
(1)<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-420c1171c6e51b8783b725d8 (cited by lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a)

```text
Art. IX.3-1.[1 � 1. De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken.
De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn.
� 2. Indien de werknemers, hetzij wegens de uitoefening van een overheidsfunctie, hetzij wegens gebruiken die eigen zijn aan het beroep en die toegelaten zijn door het bevoegd paritair comit�, verplicht zijn een uniform of gestandaardiseerde kledij te dragen die voorgeschreven is door een koninklijk besluit of een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten.]1
----------
(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK II. - Technische voorwaarden
```

### wellbeing-at-work-code-2017 p-d00fbcc373fc1768252c4a41 (cited by lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d)

```text
Art. IX.3-2.� 1. De werkkledij moet:
1� alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;
2� [1 aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;]1
3� aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;
4� rekening houden met de ergonomische eisen;
5� aangepast zijn aan de maten van de werknemer;
6� vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen.
Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen.
� 2. De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een "streepjescode".
----------
(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK III. - Gebruiksvoorwaarden
```

### wellbeing-at-work-code-2017 p-d2a0708a07465d43696a1539 (context by lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d)

```text
Art. IX.3-3.[1 [2 De werkgever stelt]2 zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij.
Rekening houdend met de criteria vastgelegd in artikel IX.3-2, � 1, betrekt de werkgever de bevoegde preventieadviseur alsook het Comit� bij de keuze van de werkkledij.
Zonder afbreuk te doen aan dit artikel, kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij.]1
----------
(1)<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>
(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (context by lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-13d6e78420fd594f5ab08b8f (cited by lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Art. VI.1-29. Om te voorkomen dat werknemers door bepaalde chemische agentia of bepaalde werkzaamheden waarbij chemische agentia worden gebruikt, worden blootgesteld aan risico's voor hun gezondheid, zijn het produceren, vervaardigen of gebruiken op het werk van de in bijlage VI.1-3 vermelde chemische agentia, alsmede de aldaar vermelde werkzaamheden, verboden voor zover aangegeven in genoemde bijlage.
```

### wellbeing-at-work-code-2017 p-549a28a96db16f0ad9222642 (cited by lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Art. VI.1-30. De Minister kan afwijkingen van het in artikel VI.1-29 bedoelde verbod toestaan.
De vergunning wordt slechts toegestaan in de volgende gevallen en mits de werkgever de in het derde lid bedoelde maatregelen treft :
1� wanneer het gaat om louter wetenschappelijk onderzoek en beproeving, met inbegrip van analyse;
2� voor werkzaamheden die gericht zijn op de verwijdering van de chemische agentia die aanwezig zijn in de vorm van bijproducten of afvalproducten;
3� voor de productie van de in artikel VI.1-29 bedoelde chemische agentia voor gebruik als tussenproducten, en voor zodanig gebruik.
De blootstelling van werknemers aan de in artikel VI.1-29 bedoelde chemische agentia moet worden voorkomen, met name door de productie en het vroegst mogelijke gebruik van deze chemische agentia als tussenproducten in ��n gesloten systeem te laten plaatsvinden, waar deze chemische agentia slechts uitgenomen mogen worden voor zover dat nodig is voor de controle op het proces of voor het onderhoud van het systeem.
De vergunningen tot afwijkingen van het verbod worden individueel verleend en zijn slechts overdraagbaar onder volgende voorwaarden :
1� de gebruiksomstandigheden blijven onveranderd;
2� de overdracht wordt gemeld aan de Minister en gaat vergezeld van een afschrift van de notulen van de vergadering van het Comit� waarin het advies omtrent deze overdracht werd ingewonnen en van een geschreven advies van de bevoegde preventieadviseur;
3� het gunstig advies van de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-c67734b92a2295b1995341e0 (cited by lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Art. VI.1-31.Wanneer overeenkomstig artikel VI.1-30 afwijkingen worden gevraagd, dient de werkgever de volgende gegevens aan de algemene directie HUA te bezorgen :
1� de reden voor het verzoek om afwijking;
2� de per jaar te gebruiken hoeveelheden van het chemische agens;
3� de betrokken werkzaamheden of reacties of processen;
4� het aantal werknemers dat waarschijnlijk betrokken is;
5� de geplande voorzorgsmaatregelen ter bescherming van [1 het welzijn]1 van de betrokken werknemers;
6� de technische en organisatorische maatregelen die zijn genomen om blootstelling van de werknemers te voorkomen;
7� het advies van het Comit� en van de bevoegde preventieadviseur.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-2bc10ead59aab953bb2db727 (context by lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41)

```text
Art. VI.1-32. Het is verboden wittefosforhoudende lucifers te vervaardigen, te gebruiken en in voorraad te houden.
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

### wellbeing-at-work-code-2017 p-313c70db84f1b5c0babc80f6 (cited by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-41.Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe.
Deze maatregelen worden v��r de aanvang van de werken voorgelegd voor advies aan het Comit�.
----------
(1)<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9c4ca5166393446c3050cd98 (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-44. De werkgever neemt collectieve preventiemaatregelen zoals de isolering, ventilatie, afzuiging, bevochtiging, onderhoud van de lokalen, keuze van de technieken, apparatuur en gereedschap, en het ter beschikking stellen van sanitaire installaties.
```

### wellbeing-at-work-code-2017 p-db5bac49b398a531c9c2a9ab (cited by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-45.Hij treft maatregelen om te voorkomen dat vezels afkomstig van asbest of asbesthoudende materialen zich buiten de arbeidsplaatsen waar de activiteiten plaatsvinden verspreiden [1 en dat, bij werkzaamheden die in afgesloten ruimten worden verricht, de afgesloten ruimte luchtdicht wordt gemaakt en mechanisch geventileerd door extractie]1.
De arbeidsplaatsen worden net gehouden, vrij van enig afval van asbesthoudend materiaal.
----------
(1)<KB 2025-12-19/29, art. 24, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-b7d52d6c3f2196fd1b1a04df (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Art. VI.3-46. Overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, worden er borden geplaatst die ervoor waarschuwen dat een overschrijding van de grenswaarde mogelijk is, en dat de werkzone enkel toegankelijk is voor daartoe opgeleide werknemers.
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (cited by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-b95e4f7d-7447-467b-873b-c627c06f1e2a)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### wellbeing-at-work-code-2017 p-e9ca5d8ab29c5cd6d714b4dc (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-4. De werkgever bepaalt welke gevaren aanleiding kunnen geven tot het gebruik van PBM.
Hiertoe kan hij het indicatief schema opgenomen in de bijlage IX.2-1 gebruiken.
```

### wellbeing-at-work-code-2017 p-548874e8b8f10a1e24050a74 (cited by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-5.De werkgever bepaalt de omstandigheden waaronder een PBM gebruikt moet worden, inzonderheid wat betreft de duur van het dragen.
Deze omstandigheden worden bepaald in functie van de ernst van het risico, de frequentie van de blootstelling aan het risico en de kenmerken van de werkpost van iedere werknemer afzonderlijk, alsmede van de doeltreffendheid van het PBM.
Voor het bepalen van de omstandigheden waaronder een PBM moet worden gebruikt, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de [1 preventieadviseur-arbeidsarts]1.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-191d5f1b7e42eeb66470e1c5 (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-6. In elk geval is de werkgever ertoe gehouden voor de activiteiten en arbeidsomstandigheden bepaald in bijlage IX.2-2, de PBM vermeld in die bijlage ter beschikking te stellen van de werknemers.
```

### wellbeing-at-work-code-2017 p-2a917575c2fb90896b6f865c (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.1-20.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers over adequate informatie en, in voorkomend geval, over instructies beschikken die tot doel hebben ervoor te zorgen dat de werknemers over alle vereiste kennis beschikken betreffende het juiste gebruik van de CBM.
Deze informatie en deze instructies bevatten ten minste:
1� de omstandigheden waaronder de CBM dienen te worden gebruikt;
2� de voorzienbare abnormale situaties die zich kunnen voordoen;
3� de conclusies die, in voorkomend geval, kunnen worden getrokken uit de bij het gebruik van CBM opgedane ervaringen.
Deze informatie en deze instructies moeten voor de betrokken werknemers begrijpelijk zijn.
Voor elk CBM moeten schriftelijke instructies bestaan die nodig zijn voor:
a) zijn installatie;
b) zijn gebruikswijze;
c) zijn onderhoud;
d) zijn nazicht en controle.
� 2. De nota's die de inlichtingen en de instructies bevatten worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
TITEL 2. - PERSOONLIJKE BESCHERMINGSMIDDELEN
HOOFDSTUK I. - Algemene bepalingen
Afdeling 1. - Toepassings gebied
```

### wellbeing-at-work-code-2017 p-de9c96586444cd9b458b747b (cited by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-1.Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27�, met uitzondering van:
a) gewone en uniforme werkkledij die niet specifiek bedoeld is om [1 het welzijn]1 van de werknemer te beschermen;
b) PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;
c) PBM van wegvervoermiddelen;
d) sportuitrusting;
e) zelfverdedigings- of afschrikkingsmateriaal;
f) draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren.
----------
(1)<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-8e2e757b33f065c5fb6b2145 (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-2.De werkgever is er, overeenkomstig de bepalingen van artikel 5 van de wet en de artikelen I.2-6 en I.2-7, toe gehouden de risico's inherent aan de arbeid op te sporen en de ge�igende materi�le maatregelen te treffen om hieraan te verhelpen.
Wanneer de risico's niet uitgeschakeld kunnen worden aan de bron of niet voldoende beperkt kunnen worden met maatregelen, methodes of proced�s op het gebied van de arbeidsorganisatie of met collectieve technische beschermingsmiddelen, [1 worden de PBM gebruikt waarvan een niet uitputtende lijst is opgenomen in de bijlage IX.2-3]1.
----------
(1)<KB 2021-10-17/05, art. 2, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-e8b754d48c2aa852b8571177 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-3. BIJLAGE I.6-3
Lijst van letsels bedoeld in artikel I.6-2, 2�, b)
(de letsels zijn gedefinieerd en gecodeerd overeenkomstig het Europees registratiesysteem voor oorzaken en omstandigheden van arbeidsongevallen in Europa en aangevuld met Belgische codes, aangeduid met * na de code - zie ook tabel E van de bijlage II.1-4)
- vleeswonden met verlies van weefsel die aanleiding geven tot een meerdaagse arbeidsongeschiktheid (code 013*);
- botbreuken (codes 020 tot 029);
- traumatische amputaties (verlies van ledematen - code 040);
- afzettingen (code 041*);
- schuddingen en inwendige letsels die in afwezigheid van behandeling levensbedreigend kunnen zijn (code 053*);
- schadelijke effecten van elektriciteit die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 054*);
- brandwonden die aanleiding geven tot meerdaagse arbeidsongeschiktheid of chemische of inwendige verbrandingen of bevriezingen (codes 060 tot 069);
- acute vergiftigingen (codes 071 en 079);
- verstikkingen en verdrinkingen (codes 081 tot 089);
- effecten van straling (niet thermische) die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 102).
```

### wellbeing-at-work-code-2017 p-590d811bb7f959bea4015f85 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-4. BIJLAGE I.6-4
[1 Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1
Voor het invullen van het [1 ...]1 verslag wordt rekening gehouden met de volgende elementen en verwijzingen :
Rubriek I
In deze rubriek worden de identificatiegegevens van de deskundige vermeld.
Punt (d) Dossiernummer TWW : hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is.
Rubriek II
Adres : straat, nummer, postcode en gemeente - of de exacte en ��nduidige plaatsbepaling bij middel van geografische co�rdinaten met vermelding van alle plan en/of kaartgegevens.
Rubriek III
De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater, 3�, c) van de wet.
In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken.
Punt c) : indien geen rijksregisternummer, dan een ander identificatienummer met vermelding van het type.
Rubriek IV
Deze gegevens worden ingevuld in de situaties bedoeld bij artikel 94ter, �� 1 en 2 van de wet.
Deze rubriek moet opgesplitst worden in evenveel delen als er werkgevers met slachtoffers zijn.
Punt j) : indien ervaring of statuut relevant zijn voor het ongeval en de te nemen preventiemaatregelen, dan moet de deskundige dit in zijn verslag vermelden.
Rubriek V
Deze gegevens zijn bedoeld voor de situatie bedoeld in artikel 94ter, � 2, van de wet en betreffen de andere betrokken personen dan de werkgever van het/de slachtoffer(s).
Punt (e) : bevat desgevallend gegevens betreffende de preventieadviseur(s) en de externe preventiedienst(en).
Rubriek VI
```

### wellbeing-at-work-code-2017 p-d4c4dcb1394b6e86249d2113 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
De gegevens in deze rubriek betreffen de identificatie van de arbeidsongevallenverzekeraar(s) aan wie het verslag moet meegedeeld worden conform artikel 94quater, 3�, c) van de wet en die conform artikel 94quinquies van de wet moeten instaan voor de betaling van het honorarium (of de deelhonoraria) van de deskundige.
Rubriek VII
In deze rubriek worden de gegevens vermeld met betrekking tot de ter plaatse afgelegde bezoeken (aantal, data, uur, aard van het bezoek : interview, onderzoek ter plaatse ...).
Rubriek VIII
In deze rubriek wordt vermeld met wie de deskundige in het kader van zijn onderzoek contact heeft opgenomen (met vermelding van naam, functie, ...).
Punt c) betreft inzonderheid de EDPB en de leidinggevende van het slachtoffer.
Rubriek IX
Deze rubriek bevat gedetailleerde gegevens betreffende het ongeval.
Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal (��nduidig te nummeren en als bijlage toe te voegen). Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats, waarvan de gedetailleerdheid moet toelaten de omstandigheden van het EAO juist in te schatten.
De deskundige onderzoekt de volledige werkpost van het slachtoffer van het EAO rekening houdend met de welzijnsreglementering.
Punt c) : de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan. Zo ja, maakt hij in het verslag melding van deze gebeurtenissen en de gevolgen hiervan voor de onderneming waar het ongeval gebeurd is.
Punt d) : de deskundige maakt een betrouwbare schatting (en legt uit hoe hij het gedaan heeft) van de ernstgraad van het onderzocht ernstig arbeidsongeval, m.a.w. hij dient aan te geven hoeveel werknemers per jaar dergelijk ernstig arbeidsongeval zouden hebben, mochten er bij die werkgever 100.000 werknemers onder dezelfde welzijnsomstandigheden werken.
De deskundige formuleert duidelijke richtlijnen voor het voeren van een uitgebreid onderzoek in de ganse organisatie(s) van het/de slachtoffer(s); de deskundige somt afzonderlijk de oorzakelijke factoren op dewelke vermoedelijk elders in de betrokken organisatie(s) aanwezig zijn teneinde ze te doen opsporen door de IDPB's van die organisatie(s).
Rubriek X
Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval.
a) Primaire oorzaken :
1. ontbrekend of niet correct gebruikt collectief beschermingsmiddel;
2. ontbrekend of niet correct gebruikt persoonlijk beschermingsmiddel;
3. ontbrekende of kortgesloten beveiliging van een machine;
4. andere.
```

### wellbeing-at-work-code-2017 p-5de9fe4d88a0d065c5d71d32 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
b) secundaire oorzaken :
1. niet uitgevoerde risico-evaluatie(s);
2. ontbrekende instructie(s);
3. gebrekkig toezicht op de naleving van de instructies of het niet of niet voldoende gevolg geven aan het advies van de IDPB, de EDPB of de EDTC;
4. niet correct functionerende IDPB.
c) tertiaire oorzaken :
1. ontwerp- of fabricagefout aan een van buitenaf betrokken arbeidsmiddel;
2. niet correct advies geformuleerd door een EDPB;
3. niet correct advies geformuleerd door een EDTC.
De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen.
Rubriek XI
De deskundige wendt de gepaste analysetechnieken aan, met dien verstande dat :
- het om een gestructureerde verwerkingsmethode van de verzamelde gegevens dient te gaan;
- hij motiveert waarom de gebruikte analysetechniek de gepaste is.
Rubriek XII
De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi�le en organisatorische maatregelen.
Bij de formulering van de materi�le en organisatorische aanbevelingen dient de deskundige dit te doen in de volgorde van de hi�rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet.
Voor wat de materi�le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte.
Rubriek XIII
De deskundige maakt in deze rubriek melding van alle bestemmelingen van zijn verslag.
```

### wellbeing-at-work-code-2017 p-0792e1ebd0bf8b133f3d053e (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Rubriek XIV
De deskundige eindigt zijn verslag met de clausule : "Wat dit arbeidsongevallenonderzoek betreft, verklaar ik het persoonlijk te hebben uitgevoerd, het geheim ervan niet te schenden en niet het voorwerp van enig belangenconflict uit te maken", gevolgd door een plaats- en tijdsbepaling en zijn handtekening.
De woorden "het geheim ervan niet te schenden" houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden, andere dan deze bedoeld in artikel 94quater, 3�, van de wet.
Lijst van de gebruikte afkortingen :
CPB : comit� preventie en bescherming op het werk
EAO : ernstig arbeidsongeval
EDPB : externe dienst preventie en bescherming op het werk
EDTC : externe dienst voor technische controle op de werkplaats
GPP : globaal preventieplan
IDPB : interne dienst preventie en bescherming op het werk
JAP : jaarlijks actieplan
KBO : kruispuntenbank ondernemingen
Tf : telefoon
TWW : Toezicht Welzijn op het Werk.
----------
(1)<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-095414f025812e544cda3f0c (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-5.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

