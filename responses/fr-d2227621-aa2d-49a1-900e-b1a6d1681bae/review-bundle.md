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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6

- inputSha256: `a102bc07f72c2b3418a9898443a204fb6a1fcea3b348544e3d432d51c64e882b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (cited), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (cited), wellbeing-at-work-code-2017/p-f94ee421cd150bcb92fdf019 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6","kind":"obligation","title":"Codex on well-being at work art. VI.3-4 § 1 with art. VI.3-5: every employer draws up an inventory of all asbestos and asbestos-containing material in all parts of its buildings (including common parts) and in the work and protective equipment at the workplace, asking owners and other sources such as listed registers for information where needed; hard-to-reach parts that cannot cause exposure in normal conditions are excluded and sampling may not damage intact material not disturbed in normal conditions; the inventory is updated yearly and after any event changing the material's state, removal, encapsulation or discovery of unlisted asbestos; it rests on visual inspection, sampling under annex VI.3-5 and the FPS Employment model","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal,"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"na inkapseling van asbesthoudend materiaal,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Every employer, for the buildings and the work and protective equipment at its workplace.","evidenceIds":["e1","e9"]},"action":{"text":"Draw up an inventory of all asbestos and asbestos-containing material in all parts of the buildings (including any common parts) and in the work equipment and protective equipment at the workplace; where needed, request all useful information from the owners and from other sources, including relevant registers listed on the FPS Employment website. Method (art. VI.3-5): the inventory is drawn up, updated or extended on the basis of a visual inspection; where samples must be taken, sampling follows annex VI.3-5; the model made available on the FPS Employment website is used.","evidenceIds":["e1","e9","e2","e3","e10","e11","e12"]},"conditions":[{"text":"Sampling for the inventory may not damage intact material that is not disturbed in normal conditions.","evidenceIds":["e5"]}],"exceptions":[{"text":"The duty does not apply to parts of buildings, machines and installations that are hard to reach and cannot give rise to exposure to asbestos in normal conditions; before works that may expose workers, § 2 requires the employer-client to extend the inventory to those parts (recorded in lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83).","evidenceIds":["e4"]}],"timing":[{"text":"Update yearly, and after every event or action changing the state of the asbestos-containing material present, after removal of asbestos-containing material, after encapsulation of asbestos-containing material, and after detection of asbestos-containing material not listed in the inventory.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"Regular update interval: yearly.","evidenceIds":["e6"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b82c4880-2a09-40c3-be85-8159ba4e0e85 after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Amendments: art. VI.3-4 by the royal decrees of 12 February 2023 (in force 9 March 2023) and 19 December 2025 (in force 22 December 2025); art. VI.3-5 by the same decrees (the model sentence in force 22 December 2025). No transitional rule for these articles was found in the archived text.","Annex VI.3-5 (sampling method) is in the archived text (passages under 'Art. NVI.3-5') but its content was not assessed for this proposition. Art. VI.3-6 (in force 22 December 2025) separately requires the employer, after the Committee's prior advice, to engage an asbestos-inventory expert to draw up and extend the inventory, and an approved laboratory where an inspector deems it necessary or the Committee disputes the inventory; that duty is set out, with guidance, in lk-de593baa-3029-4938-a714-9e367d38a8b7 and is not part of this proposition.","Regional rules (for example the Flemish asbestos certificate) are separate and not covered (REG-c4e859dd).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b82c4880-2a09-40c3-be85-8159ba4e0e85","evidenceIds":["e1"],"note":"Atomic successor: the standing inventory of art. VI.3-4 § 1 by every employer, with the art. VI.3-5 method."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-4, Art. VI.3-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5e887ed5-5596-4e35-bc51-80d42f362411

- inputSha256: `a683642e8181fc88e7a7eb39cd6efc4a26fe5bfb6e81e0f37b276bbbc9073ac4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (context), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e887ed5-5596-4e35-bc51-80d42f362411","kind":"obligation","title":"An employer who wants to show that its workers are not exposed to chemical-agent concentrations above the limit value must use the upper limit of the confidence interval (measurement uncertainty added to the result) (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"The employer who wants to show that he does not expose his workers to concentrations above the limit value.","evidenceIds":["e1"]},"action":{"text":"Use the upper limit of the confidence interval of the measurement result (the measurement uncertainty added to the result) when comparing it with the limit value.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the employer wants to show that the workers are not exposed above the limit value.","evidenceIds":["e1"]},{"text":"The confidence interval is the expression of measurement uncertainty that the measurement report gives with the result (part D, item 10).","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e3"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The sentence stands in part D between items 10 and 11 of the report content; it is recorded separately because it states a rule of proof for the employer rather than a content item.","How the confidence interval is to be computed is not stated in the annex (NBN EN 482 and NBN EN 689 are listed in part B); not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63876a5e-1f82-4f57-9383-e00f6c771c15

- inputSha256: `1b44da418b17aaed74cd45f58a6f184a7a09d41dfd5aefce66b1a0efcb8fdecd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-32d10fe06f9681ab3c36156f (context), wellbeing-at-work-code-2017/p-9680a75755740e732a5689ff (cited), wellbeing-at-work-code-2017/p-8953d75623f46481b32edbc2 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63876a5e-1f82-4f57-9383-e00f6c771c15","kind":"obligation","title":"Workers must use the PPE they must have under the Codex on well-being at work and follow the instructions given to them about it (Codex art. IX.2-22)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9680a75755740e732a5689ff","quote":"De werknemers moeten gebruik maken van de PBM waarover zij krachtens deze codex moeten beschikken, en zich gedragen naar de instructies die hun in dit verband worden gegeven."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Workers who must have PPE under the Codex.","evidenceIds":["e1"]},"action":{"text":"Use the PPE they must have under the Codex and follow the instructions given to them about it.","evidenceIds":["e1"]},"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passage cited: p-9680a75755740e732a5689ff (art. IX.2-22).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Related: the employer must see to it that workers actually and correctly use PPE made available, taking account in particular of the art. IX.2-23 instructions (art. IX.2-17, p-470e9596c02fe07d0ae70c60); the employer's information duty is record lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3. Which PPE a worker must have follows from other Codex provisions (e.g. art. IX.2-5, record lk-5ee40a18-b906-48e5-ae22-affa9fece317) and was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e, which two blind Opus initial reviews (run-lr5-opus-w3-0439-a and -b) found joined a worker duty (art. IX.2-22) and an employer duty (art. IX.2-23); this record states the worker duty. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e","evidenceIds":["e1"],"note":"Atomic successor: the workers' duty of art. IX.2-22."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e2"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-22."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68763847-532a-4e83-ac63-59a30e762b50

- inputSha256: `3dd5fa2b8db9a58213373f91c1711a666233180953c603f1bda739eac3fb3b29`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-313c70db84f1b5c0babc80f6 (cited), wellbeing-at-work-code-2017/p-3d318244f777fa2aef748ae0 (cited), wellbeing-at-work-code-2017/p-8dd9b31d16f11672b1396068 (context), wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68763847-532a-4e83-ac63-59a30e762b50","kind":"obligation","title":"Before the actual chapter IX work (work such as repair or maintenance where the asbestos limit value is expected to be possibly exceeded despite all possible preventive technical measures, art. VI.3-41) on installations, machines, boilers and the like, and as far as technically possible, the employer examines whether and to what extent the asbestos or asbestos-containing material must first be treated, giving priority to removal over other treatment such as repair or encapsulation; removal follows chapter X (Codex art. VI.3-42)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"bij werken aan installaties, machines, ketels, enz."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"voor zover dit technisch mogelijk is"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"het uitvoeren van de eigenlijke werkzaamheden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d318244f777fa2aef748ae0","quote":"<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer carrying out chapter IX work (art. VI.3-41) on installations, machines, boilers or the like.","evidenceIds":["e4","e6","e7"]},"action":{"text":"Examine whether and to what extent the asbestos or asbestos-containing material must first be treated, giving priority to removal over other forms of treatment such as repair or encapsulation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only for work on installations, machines, boilers and the like, and only as far as this is technically possible.","evidenceIds":["e4","e5"]},{"text":"Within chapter IX of title 3: work such as repair and maintenance where the limit value is expected to be possibly exceeded despite all possible preventive technical measures (art. VI.3-41).","evidenceIds":["e6","e7"]},{"text":"If the asbestos must be removed, the employer applies chapter X (demolition and removal).","evidenceIds":["e3"]}],"timing":[{"text":"Before the actual work is carried out.","evidenceIds":["e8"]},{"text":"Priority to removal inserted by the royal decree of 19 December 2025 (art. 23), in force 22 December 2025.","evidenceIds":["e9"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. VI.3-41 also requires the chapter's measures to be submitted to the Committee for advice before the works start; that duty is not part of this record.","The work plan of art. VI.3-43 is stated in lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-d9b41498-aa06-4f37-8ef4-eab575e7c804, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled art. VI.3-42 (prior examination, limited to installations, machines, boilers and the like and to what is technically possible) with art. VI.3-43 (work plan for all chapter IX work); this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9b41498-aa06-4f37-8ef4-eab575e7c804","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-42, Art. VI.3-41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d54e53b-c7bf-4d7b-80a9-933101317647

- inputSha256: `8588b694f4cd47de7a8f391ffd3fbd6ce93fccd54b9c9aaf6b15212c134a748b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-859d69ca649acc50257abb0c (context), wellbeing-at-work-code-2017/p-c10238ebbe50b3d77a2d592c (cited), wellbeing-at-work-code-2017/p-b8e4aea47d81629084f67a13 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d54e53b-c7bf-4d7b-80a9-933101317647","kind":"deadline","title":"Without prejudice to art. VII.1-59, the occupational physician immediately gives a tetanus booster to a worker in whom, more than five years after the basic vaccination or the last booster, he finds a wound he thinks may lead to infection by Clostridium tetani (Code art. VII.1-68)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"Onverminderd de bepalingen van artikel VII.1-59, dient de [1 preventieadviseur-arbeidsarts]1 onmiddellijk een rappelinenting toe aan de werknemer bij wie hij meer dan vijf jaar na de basisinenting of de rappelinenting een wonde vaststelt waarvan hij denkt dat ze besmetting door Clostridium tetani tot gevolg kan hebben."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician.","evidenceIds":["e1"]},"action":{"text":"Immediately give the worker a tetanus booster.","evidenceIds":["e1"]},"conditions":[{"text":"The physician finds, more than five years after the basic vaccination or the last booster, a wound he thinks may lead to infection by Clostridium tetani.","evidenceIds":["e1"]},{"text":"Without prejudice to art. VII.1-59 (before vaccinating, the vaccinating doctor asks about recent vaccinations and checks for contra-indications).","evidenceIds":["e1"]},{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e2"]}],"timing":[{"text":"Immediately, where more than five years have passed since the basic vaccination or the last booster.","evidenceIds":["e1"]},{"text":"The physician's title was amended by the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The article does not limit itself expressly to workers covered by art. VII.1-65; it sits in the tetanus subsection of title VII.1.","For Flie: no medical data and no wound records.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-68 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e1"],"note":"Atomic successor: art. VII.1-68 (physician's immediate booster after a risky wound)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-68, Art. VII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b

- inputSha256: `1d98ed0a7f55a51b72ea5e943a9c095ace88b739a1ab812f10c2fa1a9f18cd68`
- dependencyDigests: `{"lk-373704db-3059-4230-9b17-ad260c24f241": "27446326b436c3d72ea024b9e7cbaf0e0d93834a7f17000f2cbee71ad56ef141"}`
- passages: wellbeing-at-work-code-2017/p-c9e00b63d3e5114f3a9ac643 (context), wellbeing-at-work-code-2017/p-851c9b6bedeeb32014a658dc (cited), wellbeing-at-work-code-2017/p-b80729a7a7deca2a6847ffdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b","kind":"obligation","title":"Codex art. VI.1-45, last paragraph: where workers are exposed in a pattern that clearly departs from the normal (such as a working day over 8 hours, a working week over 40 hours or over 5 days), the prevention adviser-occupational physician makes a reasoned proposal for the limit value to apply; the proposal is submitted for the advice of the undertaking's Committee and kept available to the inspectors","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"Wanneer werknemers worden blootgesteld volgens een patroon dat duidelijk afwijkt van het normale"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"(zoals een werkdag van meer dan 8 uur, een werkweek van meer dan 40 uur of een arbeidsweek van meer dan 5 dagen)"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"preventieadviseur-arbeidsarts"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"een gemotiveerd voorstel voor de in dat geval te hanteren grenswaarde. Dit voorstel wordt om advies voorgelegd aan het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"ter beschikking gehouden van de met het toezicht belaste ambtenaren."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Prevention adviser-occupational physician (of the employer whose workers are exposed to chemical agents).","evidenceIds":["e3"]},"action":{"text":"Formulates a reasoned proposal for the limit value to be applied in that case; the proposal is submitted for advice to the Committee of the undertaking concerned and kept available to the inspectors (the text does not say who submits it).","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Workers are exposed in a pattern that clearly departs from the normal, for example a working day of more than 8 hours, a working week of more than 40 hours or of more than 5 days.","evidenceIds":["e1","e2"]}],"limitations":["Split in LR5 from lk-5ba42313-c882-45d9-a30d-e08919326b9a; passages: p-851c9b6bedeeb32014a658dc.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","'preventieadviseur-arbeidsarts' was inserted by the royal decree of 14 May 2019 (in force 21 June 2019) and 'ter beschikking gehouden van de met het toezicht belaste ambtenaren' by the royal decree of 7 February 2018 (in force 8 March 2018), per the Justel footnotes. The text gives no method for the adapted value and does not say whether it binds before the Committee's advice.","For Flie: long days or weeks recorded in Flie's timeline could in theory point to abnormal patterns; this link is the researcher's, not the text's, and Flie should not compute exposure.","LR5 improvement 2026-12-12: split from the compound record lk-5ba42313-c882-45d9-a30d-e08919326b9a, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the occupational physician's duty for abnormal exposure patterns. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ba42313-c882-45d9-a30d-e08919326b9a","evidenceIds":["e1"],"note":"Atomic successor: art. VI.1-45, last paragraph (physician's reasoned proposal for abnormal exposure patterns)."},{"type":"DEPENDS_ON","target":"lk-373704db-3059-4230-9b17-ad260c24f241","evidenceIds":["e4"],"note":"The proposal concerns the limit value 'te hanteren' instead of the annex VI.1-1 value that art. VI.1-44 forbids exceeding (target)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.1-45. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8

- inputSha256: `31e69aa385ec82a40be89e2032d82ce2648604e296d52c1fe20f2961f49b5031`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (context), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (cited), wellbeing-at-work-code-2017/p-bb82c00554ee8dcece5bfe62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8","kind":"obligation","title":"Codex on well-being at work art. VIII.1-1: when designing and adapting workstations the employer takes ergonomics into account to prevent musculoskeletal disorders, carrying out a risk analysis of biomechanical factors (force in gripping, lifting, pushing, pulling and carrying, repetitive movements, duration and frequency, awkward or static postures, movement range and speed, contact pressure) and of other workstation factors, and checks regularly and at least once a year, and after any change, whether the analysis must be updated","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"houdt de werkgever rekening met de ergonomie op het werk, teneinde MSA of andere gezondheidsproblemen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"het gebruik van kracht, inzonderheid bij grijpen, samendrukken, torsie, druk, vastgrijpen, tillen of laten zakken, duwen of trekken, dragen of verplaatsen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"repetitieve bewegingen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"de werkhoudingen, inzonderheid extreme, ongemakkelijke, ongunstige of statische houdingen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"De werkgever gaat regelmatig, en in elk geval"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"alsook bij elke wijziging die de blootstelling van werknemers aan musculoskeletale risico"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"voert de werkgever een risicoanalyse uit van de musculoskeletale risico"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"keer per jaar, na of de risicoanalyse geactualiseerd moet worden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"}],"actor":{"text":"Every employer.","evidenceIds":["e1"]},"action":{"text":"Take ergonomics into account and carry out a musculoskeletal risk analysis covering force, repetition, posture and other factors.","evidenceIds":["e1","e7","e2","e3","e4"]},"timing":[{"text":"Review regularly and at least once a year (the words 'één keer per jaar' are broken in the extraction), and after any change affecting exposure.","evidenceIds":["e5","e6","e8"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-836a02cbd6f57e985bee5f73.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Article inserted by the royal decree of 19 March 2024 (in force 25 May 2024). The yearly review is read from block 7471 where 'één' is broken by the extraction.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-25","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83

- inputSha256: `c971681a83517b99bcb4666cb6b2441a4ae31aba76310b8aee1c436e49b46702`
- dependencyDigests: `{"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6": "a102bc07f72c2b3418a9898443a204fb6a1fcea3b348544e3d432d51c64e882b"}`
- passages: wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (cited), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (cited), wellbeing-at-work-code-2017/p-f94ee421cd150bcb92fdf019 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83","kind":"obligation","title":"Codex on well-being at work art. VI.3-4 § 2 with art. VI.3-5: before asbestos removal, demolition or other works that may expose workers to asbestos begin, the employer-client of those works extends the art. VI.3-4 § 1 inventory with data on asbestos in hard-to-reach parts of buildings, machines and installations that cannot cause exposure in normal conditions; sampling may then damage intact material; the extension rests on visual inspection, sampling under annex VI.3-5 and the FPS Employment model","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"The employer-client (werkgever-opdrachtgever) of asbestos removal, demolition or other works that may involve exposure to asbestos.","evidenceIds":["e1"]},"action":{"text":"Extend the inventory of art. VI.3-4 § 1 with data on the presence of asbestos and asbestos-containing material in the parts of buildings, machines and installations that are hard to reach and cannot give rise to exposure in normal conditions. Method (art. VI.3-5): the inventory is drawn up, updated or extended on the basis of a visual inspection; where samples must be taken, sampling follows annex VI.3-5; the model made available on the FPS Employment website is used.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"The works are asbestos removal, demolition or other works that may involve exposure to asbestos.","evidenceIds":["e1"]},{"text":"In that case, sampling may damage intact material that is not disturbed in normal conditions (unlike under § 1).","evidenceIds":["e3"]}],"timing":[{"text":"Before the works start.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b82c4880-2a09-40c3-be85-8159ba4e0e85 after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Amendments: art. VI.3-4 by the royal decrees of 12 February 2023 (in force 9 March 2023) and 19 December 2025 (in force 22 December 2025); art. VI.3-5 by the same decrees (the model sentence in force 22 December 2025). No transitional rule for these articles was found in the archived text.","Annex VI.3-5 (sampling method) is in the archived text (passages under 'Art. NVI.3-5') but its content was not assessed for this proposition. Art. VI.3-6 (in force 22 December 2025) separately requires the employer, after the Committee's prior advice, to engage an asbestos-inventory expert to draw up and extend the inventory, and an approved laboratory where an inspector deems it necessary or the Committee disputes the inventory; that duty is set out, with guidance, in lk-de593baa-3029-4938-a714-9e367d38a8b7 and is not part of this proposition.","Regional rules (for example the Flemish asbestos certificate) are separate and not covered (REG-c4e859dd).","For a construction company this duty falls on whoever is the employer-client of the works; whether a contractor or its own client holds that role on a given site is not settled by the article and was not researched.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b82c4880-2a09-40c3-be85-8159ba4e0e85","evidenceIds":["e1"],"note":"Atomic successor: the pre-works extension of art. VI.3-4 § 2, a different actor (the employer-client) and trigger."},{"type":"DEPENDS_ON","target":"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6","evidenceIds":["e1"],"note":"The extension applies to the inventory of art. VI.3-4 § 1, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-5, Art. VI.3-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83561780-a7ff-4453-a428-c96247d069ff

- inputSha256: `a7b5f80fab46525f21e56066124f9cb116f91f2acbe9fbf3be3ec7e95b8df6b1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-d557f8372962c513911f7e82 (context), wellbeing-at-work-code-2017/p-461162a8f360ff127ab22a54 (cited), wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (cited), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context), wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (context), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (cited), wellbeing-at-work-code-2017/p-16157e435ada219dd264b671 (cited), wellbeing-at-work-code-2017/p-bc0c14ff4db2125512c85eed (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83561780-a7ff-4453-a428-c96247d069ff","kind":"obligation","title":"Workplace measurements of chemical agents preferably use, in this order, reference methods, standardised methods, methods published by occupational-hygiene bodies and in-house validated methods, and use the listed European standards in so far as they are relevant (Code annex VI.1-1, part B)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"Bij het uitvoeren van de metingen wordt bij voorkeur, in de volgorde, gebruik gemaakt van:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"referentiemethoden: dit zijn methoden waarvan het gebruik door een reglementering wordt voorgeschreven;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"genormaliseerde methoden: dit zijn methoden die door de nationale of internationale normalisatie-instituten of instellingen worden gepubliceerd;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"methoden gepubliceerd door in de arbeidshygi"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"in huis gevalideerde methoden: dit zijn methoden die geheel of gedeeltelijk zelf ontworpen of aangepast zijn en waarvoor aangetoond is dat zij voldoen aan voor de gebruikte techniek relevante eisen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"Voor zover ze relevant zijn voor de te verrichten metingen of analyses, wordt gebruik gemaakt van de volgende Europese normen:"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ccc508d59411d40ac3c8ec4","quote":"De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16157e435ada219dd264b671","quote":"Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"NBN EN 45544-1 tot en met NBN EN 45544-4 Directe meting met elektrische apparatuur"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Not named: part B is worded impersonally ('wordt ... gebruik gemaakt'). Reading: whoever carries out workplace measurements of chemical agents, for the employer who has them done.","evidenceIds":["e1"]},"action":{"text":"When carrying out the measurements, preferably use, in this order: (1) reference methods (whose use a regulation prescribes); (2) standardised methods published by national or international standardisation institutes or bodies; (3) methods published by bodies specialised in occupational hygiene; (4) in-house validated methods (wholly or partly self-designed or adapted, shown to meet the requirements relevant to the technique). In so far as they are relevant to the measurements or analyses, use the listed European standards (NBN EN 481, NBN EN 13205-1 to -6, NBN EN 482, NBN EN 689, NBN EN ISO 23320, NBN EN ISO 22065, NBN EN ISO 17621, NBN EN ISO 13137, NBN EN 1540, NBN EN 45544-1 to -4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"]},"conditions":[{"text":"Applies to measurements carried out in the assessment of exposure to chemical agents at work: art. VI.1-49 makes those measurements meet arts. VI.1-50 to VI.1-58, and art. VI.1-50 requires the technical rules of 'bijlage VI.1-1, B, 1' to be followed when choosing a measurement method.","evidenceIds":["e8","e9","e1"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e7"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-461162a8f360ff127ab22a54.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Bij voorkeur' (preferably): the order is a preference, not an absolute requirement; when a lower-ranked method may be used is not stated.","The standards list is quoted from the archived table; the extraction does not show the table's layout, so the numbers in the action are read from the flattened text.","Parts A (limit-value table), C (use of pumps) and D (measurement report) of annex VI.1-1 are not covered by this record.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","LR5 improvement 2026-12-12: based the scope condition on arts. VI.1-49 (p-0ccc508d59411d40ac3c8ec4) and VI.1-50 (p-16157e435ada219dd264b671) instead of the annex heading, extended e5 to the validation clause and cited the NBN EN 45544 entry from p-86aed881f92d52ad031b329a, as two blind Opus final reviews (run-lr5-opus-w3-fin2G2-a and -b) proposed. Art. VI.1-50 refers to 'B, 1', but part B of the archived annex is not divided into numbered sections (its items 1 to 4 are the ranked methods), so the exact reach of the reference is unclear; this record reads it as covering part B.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e2","e6"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1, Art. VI.1-49, Art. VI.1-50. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7

- inputSha256: `5ae1439d16c8a304bb4c075c052114754ef48c133a48f248e37814af25c1434c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (context), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (cited), wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7","kind":"obligation","title":"Codex on well-being at work art. VI.3-39: no worker may be exposed to an airborne asbestos concentration above the limit value; if it is exceeded, the work stops, the causes are found and remedied as soon as possible after advice of the occupational physician and the Committee (in urgent cases the Committee is informed), work may not resume until adequate protection is in place, and the air is measured again at once to check the measures","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"Bij overschrijding van de grenswaarde wordt het werk onderbroken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"In spoedeisende gevallen informeert de werkgever het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"De werkgever vraagt het advies van de"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Every employer whose workers are exposed to asbestos.","evidenceIds":["e1"]},"action":{"text":"Never expose workers above the limit value; on exceedance stop work, find and remedy the causes, and re-measure at once.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The occupational physician and Committee advise on the measures; in urgent cases the Committee is informed afterwards.","evidenceIds":["e7","e6"]}],"timing":[{"text":"Work may not resume until adequate protective measures are taken.","evidenceIds":["e4"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-9cb23d4c0184f4d73c072cf3.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The limit value is defined in art. VI.3-2: 0.01 fibre per cm3, as an 8-hour time-weighted average, from 21 December 2025 to 20 December 2029 under the transitional rule of art. VI.3-2, 4/1°, b); from 21 December 2029 the value of art. VI.3-2, 4° applies, 0.002 fibre per cm3 as an 8-hour time-weighted average (the Justel note gives royal decree of 19 December 2025, art. 59, in force 21 December 2029, for the repeal of 4/1°; passages p-6fac31ca15e05925591276a7, p-6342c91d40bd3aaa9f4d9369).","Special regimes in the same title: for work such as repair and maintenance where the limit value is expected to be exceeded despite all possible preventive technical measures, art. VI.3-41 (chapter IX) requires the employer to set and apply the protective measures of that chapter, submitted to the Committee for advice before the work starts, with a work plan (art. VI.3-43); where asbestos must be removed, chapter X applies (art. VI.3-42). How the stop rule of art. VI.3-39 applies to work planned under those chapters is not settled by the text read; this record states the stop rule as written and must not be read as the whole regime for asbestos removal or foreseeable-exceedance work (passages p-313c70db84f1b5c0babc80f6, p-3d318244f777fa2aef748ae0, p-8dd9b31d16f11672b1396068).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b), added the limitation on the chapter IX (art. VI.3-41 ff.) and chapter X regimes, whose interaction with the stop rule stays open, and the 8-hour TWA basis and the 0.002 f/cm3 value from 21 December 2029."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-39. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-928310d7-1e24-4c94-8106-ab62471439a8

- inputSha256: `6aae7c2a2d09e1cf7a0c2167a3fd8fba971da6b9a6f8af7e9cddc5da5814552f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-461162a8f360ff127ab22a54 (context), wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (cited), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context), wellbeing-at-work-code-2017/p-780769b1e5d947c074a3d446 (context), wellbeing-at-work-code-2017/p-a2e09c14d418589d63bead2d (cited), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-928310d7-1e24-4c94-8106-ab62471439a8","kind":"obligation","title":"A report of workplace measurements of chemical agents contains the method principle, the sampler's name and qualification, date and start and end time, the sampled worker's function and activity or the sampling location, a justification where stationary sampling stands for personal exposure, the conditions, the equipment, the analysis report, the result compared with the limit value with its uncertainty as a confidence interval and any further data needed to interpret it (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"Het meetverslag bevat:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"een bondige beschrijving van het principe van de methode, met eventueel een verwijzing naar de procedure;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"de naam en de kwalificatie van de persoon die de monsters heeft genomen en aan het laboratorium heeft toevertrouwd;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"de datum, en het begin- en eindtijdstip van de monsterneming;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"in het geval van een persoonlijke monsterneming, de functie van de bemonsterde werknemer en zijn activiteit tijdens de monsterneming;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"in het geval van stationaire monsterneming, de plaats van monsterneming;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"een beschrijving van de omstandigheden waarin de monsterneming is verricht;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"een bondige beschrijving van de monsternemingsapparatuur;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De werkgever stelt een verslag op over de metingen die tot doel hebben de blootstelling te vergelijken met de grenswaarde."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Het verslag bevat onder meer de elementen opgenomen in bijlage VI.1-1, D."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De inhoud van het verslag over de meting moet voldoen aan de eisen van de gebruikte metingsmethode en van de norm NBN EN 689."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Wanneer voor de metingen een beroep wordt gedaan op een erkend laboratorium, maakt het verslag van het laboratorium integraal deel uit van het verslag van de werkgever."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Ingeval de analyse wordt uitbesteed draagt het externe laboratorium de verantwoordelijkheid voor het verslag van de analyse."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De werkgever draagt de verantwoordelijkheid voor het volledige verslag van de meting, tenzij hij de meting heeft uitbesteed aan een erkend laboratorium."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer, who draws up the report on measurements meant to compare exposure with the limit value (art. VI.1-57). Where an approved laboratory is used for the measurements, its report forms an integral part of the employer's report; where the analysis is outsourced, the external laboratory is responsible for the analysis report; the employer is responsible for the complete measurement report unless he outsourced the measurement to an approved laboratory.","evidenceIds":["e14","e17","e18","e19"]},"action":{"text":"Make the measurement report contain at least ('onder meer', art. VI.1-57) the following, with a content that also meets the requirements of the measurement method used and of NBN EN 689: (1) a brief description of the principle of the method, with if need be a reference to the procedure; (2) the name and qualification of the person who took the samples and entrusted them to the laboratory; (3) the date and the start and end time of sampling; (4) for personal sampling, the function of the sampled worker and his activity during sampling; (5) for stationary sampling, the place of sampling; (6) where stationary sampling results are used to determine personal exposure, a justification for not using personal sampling; (7) a description of the conditions of sampling; (8) a brief description of the sampling equipment; (9) the test report of the sample analysis stating the method used; (10) the result and the comparison of the exposure with the limit value, with a statement of the measurement uncertainty expressed as a confidence interval; (11) where applicable, any further data needed for a correct interpretation of the results.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e15","e16"]},"conditions":[{"text":"Applies to the report on measurements meant to compare exposure with the limit value (art. VI.1-57).","evidenceIds":["e14"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e13"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passages cited: p-86aed881f92d52ad031b329a, p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Item 10 is followed in the text by two sentences on which confidence limit the employer and the supervising official use; they are separate records split from the same original.","Parts A (limit-value table), B (choice of method) and C (use of pumps) of annex VI.1-1 are not covered by this record. How long the report must be kept was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","LR5 improvement 2026-12-12: stated the actor, the minimum character of the part D list ('onder meer') and the NBN EN 689 requirement from art. VI.1-57 (p-a2e09c14d418589d63bead2d), as two blind Opus final reviews (run-lr5-opus-w3-fin2G2-a and -b) proposed. The rule of art. VI.1-57 on a reference limit value for an agent without one is not covered by this record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e11","e12"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1, Art. VI.1-57. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92ff03ca-5948-4b56-991a-df9ad8c525c9

- inputSha256: `ae4da76cfb3e1fba864d8a4e28e2228f7d24f8139038c27c7c9262491340fcb3`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b80729a7a7deca2a6847ffdf (context), wellbeing-at-work-code-2017/p-a5fd3ec382825d0f223e9879 (cited), wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (cited), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92ff03ca-5948-4b56-991a-df9ad8c525c9","kind":"obligation","title":"Codex on well-being at work arts. VI.1-47 and VI.1-48, § 1: where the presence of one or more agents as gas, vapour or airborne particles at the workplace cannot be excluded, the situation is assessed, collecting data on all factors that may influence exposure, to establish whether the limit values are complied with; a limit value is complied with if the exposure does not exceed it; where the data do not suffice to establish this reliably, they are supplemented by workplace measurements","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a5fd3ec382825d0f223e9879","quote":"niet kan worden uitgesloten, moet er een beoordeling van de situatie worden uitgevoerd om vast te stellen of de grenswaarden worden nageleefd."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a5fd3ec382825d0f223e9879","quote":"Bij deze beoordeling moeten er zorgvuldig gegevens worden verzameld over alle factoren die van invloed kunnen zijn op de blootstelling, bijvoorbeeld :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Een grenswaarde wordt nageleefd indien uit de beoordeling blijkt dat de blootstelling de grenswaarde niet overschrijdt."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2279e403a9e7a055543df986","quote":"Indien de verzamelde gegevens niet volstaan om op betrouwbare wijze vast te stellen of de grenswaarden worden nageleefd, moeten zij worden aangevuld met metingen op de arbeidsplaats."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a5fd3ec382825d0f223e9879","quote":"in de vorm van gas, damp of deeltjes in suspensie in de lucht op de arbeidsplaats"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer (the articles are worded impersonally; book VI title 1 places its duties on the employer).","evidenceIds":["e1"]},"action":{"text":"Assess the situation to establish whether the limit values are complied with, carefully collecting data on all factors that may influence the exposure (for example the agents used or produced, the activities, technical equipment and processes, and the distribution of concentrations in time and space); where the data collected do not suffice to establish compliance reliably, supplement them with measurements at the workplace.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The presence of one or more agents in the form of gas, vapour or particles suspended in the air at the workplace cannot be excluded.","evidenceIds":["e5","e1"]},{"text":"A limit value is complied with if the assessment shows that the exposure does not exceed it.","evidenceIds":["e3"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","The example factors of art. VI.1-47 (1° to 3°) are read from passage p-a5fd3ec382825d0f223e9879; their numbering carries U+FFFD. Measurements are subject to arts. VI.1-49 to VI.1-58 (see lk-297f778d-506a-4369-bbd3-c87f4b1f0734 and lk-a33bc6c1-e79b-4bbb-a844-8a6f9b1e2967); the limit values themselves (annex VI.1-1) are not stated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e1"],"note":"Atomic successor: the limit-value assessment and supplementary measurements of arts. VI.1-47 and VI.1-48, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-47, Art. VI.1-48."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-954eea35-8731-4c13-9971-9549ea222c8f

- inputSha256: `9fafeb1501b8bd574fae02bccafbdab0019e88ca3c685c8792d2a2d71744dd96`
- dependencyDigests: `{"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109": "358b6b2ba74932cb97e31b4fdaa75b6c48a56bbabac0566cbe09e56a75174f7f", "lk-6d54e53b-c7bf-4d7b-80a9-933101317647": "8588b694f4cd47de7a8f391ffd3fbd6ce93fccd54b9c9aaf6b15212c134a748b"}`
- passages: wellbeing-at-work-code-2017/p-aea4887fe9eb822efa3d7e31 (context), wellbeing-at-work-code-2017/p-d70f5c9d11185ed71d61ddcd (cited), wellbeing-at-work-code-2017/p-50f132e517411d13cc3f2d94 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-954eea35-8731-4c13-9971-9549ea222c8f","kind":"definition","title":"For tetanus vaccination at work, anti-tetanus vaccine is a vaccine of adsorbed tetanus anatoxin; basic vaccination is three successive intramuscular injections of 0.5 ml, the first two four to eight weeks apart and the third six to twelve months after the second; a booster is one intramuscular injection of 0.5 ml after the basic vaccination (Code art. VII.1-64)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"Voor de toepassing van deze onderafdeling dient te worden verstaan onder:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"waarvan de eerste twee worden uitgevoerd met een tussentijd van vier"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"acht weken en de derde, zes"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"twaalf maanden na de tweede inspuiting;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Definitions used by the subsection on tetanus vaccination (arts. VII.1-64 to VII.1-68) for workers, vaccinating doctors and the occupational physician.","evidenceIds":["e1"]},"action":{"text":"'Anti-tetanus vaccine' is a vaccine of adsorbed tetanus anatoxin; 'basic vaccination' is a series of three successive intramuscular injections of 0.5 ml anti-tetanus vaccine; 'booster' is one intramuscular injection of 0.5 ml anti-tetanus vaccine following the basic vaccination.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e8"]}],"quantities":[{"text":"Basic vaccination: three 0.5 ml injections, the second four to eight weeks after the first and the third six to twelve months after the second (the 'à' between the two numbers of each range is lost in the extraction).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Booster: one 0.5 ml injection.","evidenceIds":["e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Which workers need tetanus vaccination is set by art. VII.1-65 through annex VII.1-6, which is an image not extracted in the archived text, and by the risk analysis (chance of exposure to Clostridium tetani); which construction work is concerned was not verified.","Article without an amendment marker in the archived consolidation; its original date of entry into force was not verified.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-64 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e3","e7"],"note":"Atomic successor: art. VII.1-64 definitions (basic vaccination, booster)."},{"type":"DEFINES","target":"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109","evidenceIds":["e7"],"note":"Defines the booster ('rappelinenting') and basic vaccination used in art. VII.1-67."},{"type":"DEFINES","target":"lk-6d54e53b-c7bf-4d7b-80a9-933101317647","evidenceIds":["e7"],"note":"Defines the booster and basic vaccination used in art. VII.1-68."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VII.1-64, Art. VII.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95c8a943-6636-4856-a1e1-ba1f51490358

- inputSha256: `a812d48ab36769fd60c6ac01fb9e71964e1e322ad39a1cb21692017a63dbc33f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bc3bc507f3b3517f96362a78 (context), wellbeing-at-work-code-2017/p-79646b20a768223b3f102023 (cited), wellbeing-at-work-code-2017/p-8f1b5c443e8eea0f3617b32a (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95c8a943-6636-4856-a1e1-ba1f51490358","kind":"prohibition","title":"It is forbidden to use beryllium compounds in making lighting lamps, tube lamps and fluorescent screens, and electronic tubes (Code art. VI.1-34)","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-79646b20a768223b3f102023","quote":"Het is verboden berylliumverbindingen te gebruiken bij de fabricage van verlichtingslampen, buislampen en fluorescerende schermen, alsmede bij elektronische buizen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers and workers within the scope of the Code (reading: the prohibition is impersonal and names no duty-holder); Book VI title 1 applies where chemical agents presenting risks are or may be present at the workplace or an occupational activity involves chemical agents (art. VI.1-1).","evidenceIds":["e2"]},"action":{"text":"Do not use beryllium compounds in manufacturing lighting lamps, tube lamps and fluorescent screens, or electronic tubes.","evidenceIds":["e1"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The ministerial derogations of arts. VI.1-30 and VI.1-31 (passages p-549a28a96db16f0ad9222642, p-c67734b92a2295b1995341e0) cover only the art. VI.1-29 prohibitions, not this article; no exception was found in the archived text. Whether REACH or product rules also restrict the substance was not checked.","Manufacturing only; not relevant to a construction company's own work (our inference).","LR5 improvement 2026-12-12: split from the compound record lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70, which two independent reviews (run-lr5-opus-w4-fadf-a and -b) found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-34, Art. VI.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9712fb75-c4c4-4342-86ac-2ef2135376a4

- inputSha256: `c5840345f402d880a90b41177b8f6d5de83775a200803bfacbe4a49ed11f6c93`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-41b2119d0d8d65b66f98d5fd (cited), wellbeing-at-work-code-2017/p-a6dccb877eb938803f29b85c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c033d484843fbeb0de0a350c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-9a723a8595af7de13e4cb034 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-9126bfae06f532f812220500 (context), wellbeing-at-work-code-2017/p-978a7f39c401646ab7c828c8 (context), wellbeing-at-work-code-2017/p-255f3e3cc540e047213b6c92 (cited), wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (cited), fps-asbestos-amendment-guidance/p-709125ebd270c58bde7f4280 (cited), fps-asbestos-amendment-guidance/p-9bc77f7408d24f10ad4a7288 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-45a98a69b63c4a1f4588852e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9712fb75-c4c4-4342-86ac-2ef2135376a4","kind":"deadline","title":"Codex on well-being at work art. VI.3-27: an employer whose workers are exposed to asbestos notifies the local TWW directorate and its occupational physician before the work starts, and again whenever a change may significantly increase exposure; for chapter X works (demolition and removal) the notice is made at least fifteen calendar days before the planned start, subject to art. 45 of the royal decree of 25 January 2001, with changes of date or duration reported and justified as soon as possible, and urgent works need a written agreement of the directorate; inventory, measurement, analysis and recycling activities need only a yearly notice with a detailed overview; the FPS form is used","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"volstaat een jaarlijkse melding."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-9a723a8595af7de13e4cb034","quote":"Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:"},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-9a723a8595af7de13e4cb034","quote":"deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28."},{"id":"e16","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Voor werken omschreven in hoofdstuk X"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1cd3cdbc6e3098192a3d1c97","quote":"<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer carrying out work that exposes workers to asbestos. For a recognised asbestos-removal company, making these notices is also a condition of its recognition (art. VI.4-4, 12°).","evidenceIds":["e9","e15"]},"action":{"text":"Notify the local TWW directorate and the occupational physician on the FPS form before the work starts, and again when changes may significantly increase exposure. The FPS guidance of 30 December 2025 describes it as an online form.","evidenceIds":["e1","e2","e8","e16"]},"conditions":[{"text":"Urgent works may, as an exception to the fifteen-day rule, use an urgent notice to the local TWW directorate, but need the directorate's written agreement to be carried out urgently.","evidenceIds":["e17","e6"]},{"text":"Inventory work, fibre measurements, material analyses and receiving or processing asbestos waste in recycling facilities need only a yearly notice with a detailed overview for the inspector.","evidenceIds":["e18","e7","e10"]}],"timing":[{"text":"Chapter X works: at the latest fifteen calendar days before the planned start, subject to art. 45 of the royal decree of 25 January 2001 (prior notice of construction sites).","evidenceIds":["e20","e3","e4"]},{"text":"Changes in start date or duration after the first notice because of unforeseen circumstances are reported and justified to the local TWW directorate as soon as possible.","evidenceIds":["e19","e5"]},{"text":"Wording in force from 22 December 2025: art. 17 of the royal decree of 19 December 2025 replaced art. VI.3-27 and its art. 64 sets the date; the Justel note under the article in the consolidated Codex says the same.","evidenceIds":["e13","e14","e12","e11"]}],"limitations":["Research package rq-67eb2654e74a93a6ed9f3f30d570ab28 (wellbeing-at-work-code-2017). Assigned passages p-41b2119d0d8d65b66f98d5fd.","Sources: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (wellbeing-at-work-code-2017, archived copy), and the Justel text of the royal decree of 19 December 2025 amending the Codex with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), whose art. 17 holds the same wording. Amendments after 3 June 2026 and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters, so some stop mid-sentence.","Art. 45 of the royal decree of 25 January 2001 (prior notice of temporary or mobile sites) was not read, and how this notice relates to it and to the art. 30bis declaration of works was not settled (see REG-8bdcdf61 and batch P1-059). The FPS form and the filing channel were not read; the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance) is guidance, not law, and says the decree was published in the Belgian Official Gazette on 30 December 2025. Art. VI.3-28 (prior consultation of the Committee and the workers concerned, and passing the notice on to the employer at the place of the works) is not a claim of this proposition.","Regional asbestos rules (inventory certificates, waste) are separate and not covered. This proposition also holds what the proposition on the amending decree from batch P1-058 recorded (entry into force, recognition condition, guidance), merged here on 9 December 2026.","For Flie: a planning reminder 15 calendar days before an asbestos work order starts is a plausible office feature; Flie must not claim a notice was filed or accepted, and never sends it. Flie does not plan or supervise asbestos removal, which needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-27, Art. 64, Art. 17, Art. VI.4-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9defba0b-5db0-40a4-b834-0633209690c4

- inputSha256: `3c034e1a454e36aa2651fceb2198399198a636803bb8cddaf96091e2404cd6c7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b57d005042e78362282c4565 (context), wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (cited), wellbeing-at-work-code-2017/p-13d6e78420fd594f5ab08b8f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9defba0b-5db0-40a4-b834-0633209690c4","kind":"obligation","title":"Codex on well-being at work art. VI.1-28: containers and pipes of hazardous chemical agents not labelled under CLP are clearly marked with content, nature and hazards using CLP-conform labels; for fixed tanks over 500 litres a label at each tap point with name, pictogram, H and P statements suffices, and for laboratory glassware a marking giving immediate hazard information","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"Voor laboratoriumglaswerk wordt hieraan voldaan"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers using hazardous chemical agents in containers or pipes.","evidenceIds":["e1"]},"action":{"text":"Label containers and pipes not labelled under CLP with content, nature and hazards using a CLP-conform marking.","evidenceIds":["e1"]},"conditions":[{"text":"Fixed tanks above 500 litres: a label at each draw-off point suffices; laboratory glassware: marking giving immediate information.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"500 litres for fixed tanks.","evidenceIds":["e2"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-bab7fd6afb7948387b197b1b.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","CLP Regulation (EC) 1272/2008 was not read here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-6b06288c2c8d04321d5c69e3 (context by lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6, lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83)

```text
Art. VI.3-3.De bepalingen van boek VI, titel 2 zijn van toepassing op werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, [1 wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk]1.
----------
(1)<KB 2025-12-19/29, art. 5, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK II. - Inventaris
```

### wellbeing-at-work-code-2017 p-a46095c2e8cf0a7d7c82e7fc (cited by lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6, lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83)

```text
Art. VI.3-4.� 1. De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen (met inbegrip van de eventuele gemeenschappelijke delen), en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats. Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren [2 en uit andere bronnen, waaronder relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid]2.
De bepaling, bedoeld in het eerste lid, is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden.
[1 Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal, [2 na inkapseling van asbesthoudend materiaal,]2 en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld.]1
� 2. [1 Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in � 1 bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen.]1
----------
(1)<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6597dcf2955fd98eab96b849 (cited by lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6, lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83)

```text
Art. VI.3-5.[1 De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie.
Wanneer in het kader van de opmaak, de actualisering of de uitbreiding van deze inventaris monsters moeten worden genomen, wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5.
[3 Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]3]1
----------
(1)<KB 2023-02-12/02, art. 2, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f94ee421cd150bcb92fdf019 (context by lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6, lk-7838283e-aa9e-4db5-b7c2-4c68f6c9eb83)

```text
Art. VI.3-6.[1 Voor het opmaken en het uitbreiden van de inventaris doet de werkgever, na voorafgaand advies van het Comit�, een beroep op een expert in asbestinventarisering, die de inventarisering uitvoert overeenkomstig de bepaling van artikel VI.3-5.
Ingeval een met het toezicht belaste ambtenaar het nodig acht, of ingeval van betwisting van de opgestelde inventaris door het Comit�, doet de werkgever voor het opmaken van de inventaris een beroep op een laboratorium, erkend voor de identificatie van asbest in materialen volgens de bepalingen van boek II, titel 6.]1
----------
(1)<KB 2025-12-19/29, art. 8, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-86aed881f92d52ad031b329a (cited by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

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

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (cited by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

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

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (context by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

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

### wellbeing-at-work-code-2017 p-32d10fe06f9681ab3c36156f (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15)

```text
Art. IX.2-21. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat een lid van de hi�rarchische lijn of een andere werknemer die hiertoe een specifieke opdracht heeft gekregen en over de nodige opleiding beschikt, bij elk gebruik nagaat of het PBM nog steeds conform is aan de bepalingen van deze titel.
Hij zorgt ervoor dat de PBM na hun levensduur of na de vervaldatum verwijderd worden.
```

### wellbeing-at-work-code-2017 p-9680a75755740e732a5689ff (cited by lk-63876a5e-1f82-4f57-9383-e00f6c771c15)

```text
Art. IX.2-22. De werknemers moeten gebruik maken van de PBM waarover zij krachtens deze codex moeten beschikken, en zich gedragen naar de instructies die hun in dit verband worden gegeven.
Afdeling 8. - Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-8953d75623f46481b32edbc2 (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15)

```text
Art. IX.2-23.� 1. Onverminderd de bepalingen van artikel I.2-21, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat de werknemers over voldoende informatie en over instructies betreffende de op het werk aangewende PBM beschikken.
Deze informatie en instructies moeten schriftelijk opgesteld worden en voor de betrokken werknemers begrijpelijk zijn.
� 2. De algemene informatienota bevat alle nuttige aanduidingen betreffende:
1� de diverse soorten PBM die in de onderneming of inrichting worden gebruikt of kunnen worden gebruikt;
2� de risico's waartegen de PBM de werknemer beschermen;
3� de omstandigheden waarin de PBM dienen te worden gebruikt zoals bepaald in artikel IX.2-5;
4� de voorzienbare abnormale situaties die zich kunnen voordoen;
5� de conclusies genomen op basis van ervaring bij het gebruik van PBM.
De aanduidingen bedoeld in het eerste lid, 1� stellen het Comit� in staat deel te nemen aan de beoordeling bedoeld in artikel IX.2-10, � 1.
De instructienota opgesteld voor elk type PBM dat in de onderneming wordt gebruikt bevat de nodige aanduidingen betreffende:
1� de werking;
2� het gebruik;
3� het nazicht;
4� het onderhoud en de opslag;
5� de vervaldatum.
� 3. De algemene informatienota en de instructienota's worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-95c8a943-6636-4856-a1e1-ba1f51490358, lk-9defba0b-5db0-40a4-b834-0633209690c4)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-95c8a943-6636-4856-a1e1-ba1f51490358, lk-9defba0b-5db0-40a4-b834-0633209690c4)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-95c8a943-6636-4856-a1e1-ba1f51490358, lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-313c70db84f1b5c0babc80f6 (cited by lk-68763847-532a-4e83-ac63-59a30e762b50)

```text
Art. VI.3-41.Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe.
Deze maatregelen worden v��r de aanvang van de werken voorgelegd voor advies aan het Comit�.
----------
(1)<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (cited by lk-68763847-532a-4e83-ac63-59a30e762b50)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8dd9b31d16f11672b1396068 (context by lk-68763847-532a-4e83-ac63-59a30e762b50)

```text
Art. VI.3-43.V��r de aanvang van de werkzaamheden stelt de werkgever een werkplan op.
Dit werkplan vermeldt de maatregelen die worden genomen en de informatie die wordt verstrekt om [2 het welzijn]2 van de werknemers te waarborgen, inzonderheid :
a) het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;
c) de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;
d) de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;
e) het verstrekken van de PBM bedoeld in artikel VI.3-47;
f) de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :
1� de bescherming en ontsmetting van de met de werkzaamheden belaste werknemers;
2� de bescherming van de andere personen die zich op of nabij de arbeidsplaats bevinden;
g) de opgave van de procedure die zal worden gevolgd wanneer de herstelwerkzaamheden of onderhoudswerkzaamheden be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn.
De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v��r aanvang van de werkzaamheden een kopie van het werkplan.
Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit� en de met het toezicht belaste ambtenaren worden ingezien.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context by lk-68763847-532a-4e83-ac63-59a30e762b50, lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

### wellbeing-at-work-code-2017 p-859d69ca649acc50257abb0c (context by lk-6d54e53b-c7bf-4d7b-80a9-933101317647)

```text
Art. VII.1-67. Zolang zij, zelfs maar gedeeltelijk of met tussenpozen, werkzaamheden blijven verrichten die een verplichte inenting tegen tetanus vergen, moeten de werknemers periodiek rappelinentingen ondergaan. Deze moeten tien jaar na de basis- of de vorige rappelinenting worden toegediend.
```

### wellbeing-at-work-code-2017 p-c10238ebbe50b3d77a2d592c (cited by lk-6d54e53b-c7bf-4d7b-80a9-933101317647)

```text
Art. VII.1-68.Onverminderd de bepalingen van artikel VII.1-59, dient de [1 preventieadviseur-arbeidsarts]1 onmiddellijk een rappelinenting toe aan de werknemer bij wie hij meer dan vijf jaar na de basisinenting of de rappelinenting een wonde vaststelt waarvan hij denkt dat ze besmetting door Clostridium tetani tot gevolg kan hebben.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Onderafdeling 2.-. Inenting tegen tuberculose en tuberculinetest
```

### wellbeing-at-work-code-2017 p-b8e4aea47d81629084f67a13 (context by lk-6d54e53b-c7bf-4d7b-80a9-933101317647)

```text
Art. VII.1-69.� 1. Behalve in het geval van contra-indicatie mogen in de ondernemingen waarvan de lijst is gegeven in bijlage VII.1-6, de in de tweede kolom van die lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, zelfs maar gedeeltelijk of met tussenpozen, als zij een tuberculinetest ondergaan en, indien deze test een negatief resultaat oplevert, jaarlijks opnieuw een tuberculinetest ondergaan.
Bij tuberculine-omslag neemt de [1 preventieadviseur-arbeidsarts]1 contact op met de behandelende arts van de werknemer om zich van een follow-up te vergewissen.
� 2. In diezelfde ondernemingen kunnen, op voorstel van de [1 preventieadviseur-arbeidsarts]1, gerechtvaardigd door een bijzondere epidemiologische toestand en na advies van het Comit�, de werknemers alleen aan het werk blijven indien zij een tuberculinetest met positief resultaat hebben ondergaan of indien zij in het bezit zijn van een geneeskundige verklaring waaruit blijkt dat zij sinds drie jaar tegen tuberculose zijn inge�nt.
� 3. De bepalingen van de � 1 en � 2 zijn ook van toepassing in de ondernemingen en instellingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan de bacil mycobacterium tuberculosis.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-954eea35-8731-4c13-9971-9549ea222c8f)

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

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-c9e00b63d3e5114f3a9ac643 (context by lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b)

```text
Art. VI.1-44. De werkgever is ertoe gehouden de blootstelling zo laag mogelijk te houden. In elk geval is het verboden de grenswaarden opgenomen in bijlage VI.1-1 te overschrijden.
```

### wellbeing-at-work-code-2017 p-851c9b6bedeeb32014a658dc (cited by lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b)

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

### wellbeing-at-work-code-2017 p-b80729a7a7deca2a6847ffdf (context by lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9)

```text
Art. VI.1-46. De blootstelling via de ademhaling kan worden beoordeeld door de concentratie van het chemisch agens in de ademzone te meten.
Om technische redenen wordt deze ruimte gedefinieerd als een halve bol met een straal van 30 cm die zich bevindt voor het aangezicht. Het centrum van deze bol ligt op het middelpunt van een lijn die de oren verbindt. De basis van deze halve bol ligt in het vlak van deze lijn, het hoogste punt van het hoofd en het strottenhoofd.
Deze definitie is niet van toepassing wanneer ademhalingsbescherming gebruikt wordt.
```

### wellbeing-at-work-code-2017 p-8704336d2f9d51d15d0b2191 (context by lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8)

```text
Art. VII.1-81.De in de artikelen VII.1-77 tot VII.1-80 bedoelde kennisgeving omvat:
1� de naam en [2 het ondernemingsnummer bij de Kruispuntbank van Ondernemingen]2 van de werkgever of de onderneming;
2� de naam van de bevoegde preventieadviseur en de naam van de [1 preventieadviseur-arbeidsarts]1;
3� de resultaten van de risicoanalyse bedoeld in de artikelen VII.1-3 en VII.1-4;
4� de soort waartoe het biologische agens behoort;
5� de voorgenomen beschermende en preventieve maatregelen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 124, 029; Inwerkingtreding : 20-06-2024>
BOEK VIII.-[1 Ergonomie op het werk en preventie van MSA]1
----------
(1)<KB 2024-03-19/08, art. 2, 027; Inwerkingtreding : 25-05-2024>
Titel 1. [1 Algemene bepalingen]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk 1. [1 Risicoanalyse en preventiemaatregelen]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-836a02cbd6f57e985bee5f73 (cited by lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8)

```text
Art. VIII.1-1. [1 � 1. Bij het ontwerp, de inrichting en de aanpassing van de werkposten houdt de werkgever rekening met de ergonomie op het werk, teneinde MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt of verergerd, te voorkomen.
� 2. Daartoe voert de werkgever een risicoanalyse uit van de musculoskeletale risico's op het werk overeenkomstig artikel I.2-6, waarbij hij inzonderheid rekening houdt met de volgende biomechanische risicofactoren:
1� het gebruik van kracht, inzonderheid bij grijpen, samendrukken, torsie, druk, vastgrijpen, tillen of laten zakken, duwen of trekken, dragen of verplaatsen;
2� repetitieve bewegingen;
3� de duur en de frequentie van de bewegingen of taken;
4� de werkhoudingen, inzonderheid extreme, ongemakkelijke, ongunstige of statische houdingen;
5� de werkbewegingen, inzonderheid bereik, hoek en snelheid van de beweging;
6� de kracht van het contact, inzonderheid bij het vastgrijpen van gereedschap, of plaatselijke druk.
Bij deze risicoanalyse houdt de werkgever eveneens rekening met andere risicofactoren die verband houden met de werkpost en met de resultaten van de risicoanalyses uit de andere domeinen van het welzijn op het werk die de musculoskeletale risico's op het werk rechtstreeks of onrechtstreeks kunnen be�nvloeden.
� 3. De werkgever gaat regelmatig, en in elk geval ��n keer per jaar, na of de risicoanalyse geactualiseerd moet worden, alsook bij elke wijziging die de blootstelling van werknemers aan musculoskeletale risico's op het werk kan be�nvloeden. Indien nodig werkt hij de risicoanalyse bij.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-bb82c00554ee8dcece5bfe62 (context by lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8)

```text
Art. VIII.1-2. [1 � 1. De werkgever betrekt in elk geval de preventieadviseur van de interne dienst bij de risicoanalyse.
De werkgever betrekt eveneens de preventieadviseur-ergonoom bij de risicoanalyse:
1� wanneer de complexiteit van de analyse dit vereist en de deskundigheid zoals bedoeld in artikel II.1-13, niet aanwezig is in de onderneming;
2� wanneer dit volgt uit het bedrijfsbezoek zoals bedoeld in artikel II.3-53;
3� wanneer dit volgt uit het beleidsadvies zoals bedoeld in artikel II.3-56.
Indien nodig betrekt de werkgever ook ��n of meerdere preventieadviseurs die deskundig zijn in andere domeinen.
� 2. De risicoanalyse wordt uitgevoerd door de werkgever met medewerking van de werknemers. Raadpleging en deelname van werknemers of hun vertegenwoordigers vinden plaats overeenkomstig de bepalingen van boek II, titels 7 en 8.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-d557f8372962c513911f7e82 (context by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
231-195-2 07446-09-5 Zwaveldioxide 0,5 1,3 1 2,7
219-854-2 02551-62-4 Zwavelhexafluoride 1000 6057 * *
227-204-4 05714-22-7 Zwavelpentafluoride * * 0,01 0,1 M
232-013-4 07783-60-0 Zwaveltetrafluoride * * 0,1 0,45 M
231-639-5 07664-93-9 Zwavelzuur (nevel) (9) * 0,2 * * VI.2 (N)
(1) Einecs: European Inventory of Existing Commercial Chemical Substances.
(2) CAS: Chemical Abstracts Service Registry Number.
(3) Gemeten of berekend voor een referentieperiode van acht uur, tijdsgewogen gemiddelde
(4) Een grenswaarde voor blootstelling die niet mag worden overschreden en geldt voor een periode van 15 minuten tenzij anders vermeld
(5) ppm: deel per miljoen in luchtvolume (ml/m3)
(6) mg/m3 = milligram per kubieke meter lucht bij 20 � C en 101,3 kPa
(7) Bijkomende indeling:
- de vermelding "A" betekent dat dit agens gas of damp vrijgeeft dat of die op zich geen fysiologische werking heeft, maar het zuurstofgehalte in de lucht verlaagt. Wanneer het zuurstofgehalte daalt onder de 17-18 % (vol/vol), veroorzaakt het zuurstoftekort verstikking, die zich manifesteert zonder dat er een waarschuwing aan voorafgaat.
- de vermelding "VI.2" betekent dat het betrokken agens valt onder het toepassingsgebied van titel 2 betreffende kankerverwekkende, mutagene en reprotoxische en agentia met hormoonontregelende eigenschappen van boek VI van de codex over het welzijn op het werk op basis van de geharmoniseerde indeling ervan; de vermelding "VI.2 (N)" betekent dat het betrokken agens valt onder het toepassingsgebied van titel 2 betreffende kankerverwekkende, mutagene en reprotoxische en agentia met hormoonontregelende eigenschappen van boek VI van de codex over het welzijn op het werk op basis van de aangemelde indeling ervan.
- de vermelding "D" betekent dat. een substanti�le bijdrage aan de totale lichaamsbelasting door blootstelling van de huid, de slijmvliezen of de ogen mogelijk is, en/of gezondheidseffecten na blootstelling van de huid mogelijk zijn. Dit kan het gevolg zijn van zowel direct contact als zijn aanwezigheid in de lucht.
- de vermelding "F" betekent dat de blootstelling aan het betrokken agens geschiedt in de vorm van vezels. Hiermee wordt elk deeltje bedoeld met een lengte groter dan 5 �m en een diameter kleiner dan 3 �m, waarvan de verhouding van de lengte over de diameter groter is dan 3. In afwijking van de vermelde concentratie-eenheid (mg/m3) wordt de vezelconcentratie uitgedrukt in aantal vezels per kubieke meter. Voor de omrekening van een vezelconcentratie uitgedrukt in `aantal vezels per kubieke meter' naar een vezelconcentratie uitgedrukt in `aantal vezels per milliliter', wordt de getalwaarde van de vezelconcentratie uitgedrukt in `aantal vezels per kubieke meter' gedeeld door 106.
- de vermelding "M" duidt aan dat bij de blootstelling boven de grenswaarde irritatie optreedt of er gevaar bestaat voor acute vergiftiging. Het werkproc�d� moet zo zijn ontworpen dat de blootstelling de grenswaarde nooit overschrijdt. Bij een controle geldt dat de bemonsterde periode zo kort mogelijk moet zijn om een betrouwbare meting te kunnen verrichten. Het meetresultaat wordt dan gerelateerd aan de beschouwde periode.
(8) Tijdens de blootstellingsmonitoring voor kwik en zijn tweewaardige anorganische verbindingen moet rekening worden gehouden met relevante biologischemonitoring-technieken in aanvulling op de grenswaarde voor beroepsmatige blootstelling.
(9) Bij de keuze van een geschikte blootstellingsmonitoringmethode dient rekening gehouden te worden met eventuele beperkingen en interferenties door de aanwezigheid van andere zwavelverbindingen.
(10) Grenswaarde voor kortstondige blootstelling in verhouding tot een referentieperiode van 1 minuut.
```

### wellbeing-at-work-code-2017 p-461162a8f360ff127ab22a54 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
(11) Voor ondergrondse mijnbouw en tunnelbouw is de grenswaarde van toepassing met ingang van 21 februari 2026.
(12) Tijdens de monitoring van de blootstelling moet rekening worden gehouden met de relevante, door het Wetenschappelijk Comit� inzake grenswaarden voor beroepsmatige blootstelling aan chemische agentia (SCOEL) voorgestelde, biologische monitoringwaarden.
(13) Met NCO worden de functionele isocyanaatgroepen van de diisocyanaatverbindingen bedoeld.
B. Keuze van de meetmethode
Bij het uitvoeren van de metingen wordt bij voorkeur, in de volgorde, gebruik gemaakt van:
1� referentiemethoden: dit zijn methoden waarvan het gebruik door een reglementering wordt voorgeschreven;
2� genormaliseerde methoden: dit zijn methoden die door de nationale of internationale normalisatie-instituten of instellingen worden gepubliceerd;
3� methoden gepubliceerd door in de arbeidshygi�ne gespecialiseerde instellingen;
4� in huis gevalideerde methoden: dit zijn methoden die geheel of gedeeltelijk zelf ontworpen of aangepast zijn en waarvoor aangetoond is dat zij voldoen aan voor de gebruikte techniek relevante eisen.
Voor zover ze relevant zijn voor de te verrichten metingen of analyses, wordt gebruik gemaakt van de volgende Europese normen:
Nummer Onderwerp
NBN EN 481 Definities - deeltjesgrootteverdeling
NBN EN 13205-1 tot en met NBN EN 13205-6) Beoordeling van prestaties van instrumenten voor meting van deeltjes in lucht
NBN EN 482 Algemene eisen gesteld aan meetmethoden
NBN EN 689 Meetstrategie
NBN EN ISO 23320 Diffusieve bemonsteraars voor gassen en dampen
NBN EN ISO 22065 Buisjes voor pompen (actieve monsterneming van gassen en dampen)
NBN EN ISO 17621 Kortetermijndetectorbuisjes
NBN EN ISO 13137 Pompen voor persoonlijke monsterneming
NBN EN 1540 Terminologie
```

### wellbeing-at-work-code-2017 p-2279e403a9e7a055543df986 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9)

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

### wellbeing-at-work-code-2017 p-0ccc508d59411d40ac3c8ec4 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff, lk-92ff03ca-5948-4b56-991a-df9ad8c525c9)

```text
Art. VI.1-49. De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58.
```

### wellbeing-at-work-code-2017 p-16157e435ada219dd264b671 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-50. Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd.
```

### wellbeing-at-work-code-2017 p-bc0c14ff4db2125512c85eed (context by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-51. De monsterneming wordt verricht door :
1� de werkgever; of
2� de bevoegde preventieadviseur; of
3� de afgevaardigde(n) van het erkend laboratorium, indien voor de meting een beroep wordt gedaan op een erkend laboratorium.
De werknemers en het Comit� worden actief betrokken en geraadpleegd bij de organisatie en de uitvoering van de monsterneming, onder meer om de mogelijkheid te bieden de representativiteit van de metingen voor normale werkomstandigheden na te gaan.
In geval van betwisting betreffende de monsterneming wordt deze toevertrouwd aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (context by lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (cited by lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7)

```text
Art. VI.3-39.De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde.
Bij overschrijding van de grenswaarde wordt het werk onderbroken. De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen.
De werkgever vraagt het advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze maatregelen.
In spoedeisende gevallen informeert de werkgever het Comit� over de getroffen maatregelen.
Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn.
Om de doeltreffendheid van die maatregelen na te gaan, laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VIII.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-780769b1e5d947c074a3d446 (context by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-56. Wanneer blijkt dat de monsterneming niet correct werd uitgevoerd, bijvoorbeeld bij gebruik van een niet geschikt monsternemingsmedium of een ongeschikt debiet, weigert het laboratorium de analyse uit te voeren.
Het laboratorium ontvangt alle ter zake doende gegevens om een correcte analyse uit te voeren.
Het laboratorium bewaart alle basisgegevens van de analyse gedurende minstens vijf jaar.
Wanneer blijkt dat het laboratorium niet voldaan heeft aan de algemene kwaliteitseisen, herhaalt het de analyse van de monsters of van soortgelijke monsters zonder kosten voor de klant.
De kwaliteitseisen worden vooraf schriftelijk vastgelegd door de klant en het laboratorium op basis van beoordelingsmethodes, werkwijzen en metingen die beantwoorden aan de algemene performantievereisten en die het mogelijk maken betrouwbare en bruikbare resultaten te bekomen.
```

### wellbeing-at-work-code-2017 p-a2e09c14d418589d63bead2d (cited by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-57. De werkgever stelt een verslag op over de metingen die tot doel hebben de blootstelling te vergelijken met de grenswaarde.
Wanneer van het agens geen grenswaarde is vastgesteld, wordt als referentie een grenswaarde gebruikt van een agens waarvan de fysicochemische en toxicologische eigenschappen volgens de huidige stand van de wetenschappelijke kennis dermate gelijkaardig zijn dat de grenswaarde ervan als een referentie kan worden gebruikt.
Wanneer voor de metingen een beroep wordt gedaan op een erkend laboratorium, maakt het verslag van het laboratorium integraal deel uit van het verslag van de werkgever.
De inhoud van het verslag over de meting moet voldoen aan de eisen van de gebruikte metingsmethode en van de norm NBN EN 689. Het verslag bevat onder meer de elementen opgenomen in bijlage VI.1-1, D.
Ingeval de analyse wordt uitbesteed draagt het externe laboratorium de verantwoordelijkheid voor het verslag van de analyse.
De werkgever draagt de verantwoordelijkheid voor het volledige verslag van de meting, tenzij hij de meting heeft uitbesteed aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-7e5e3f75c83ccee2a4f92def (context by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-58. De laboratoria die analyses verrichten van dergelijke monsters, nemen deel aan interlaboratoriumvergelijkingen of vakbekwaamheidsprogramma's, of verrichten analyses van proefmonsters wanneer de algemene directie TWW erom verzoekt.
Wanneer de resultaten van een laboratorium dat deelneemt aan deze proeven of programma's onvoldoende zijn, kunnen de verslagen van het laboratorium ongeldig worden verklaard en in dat geval dienen de hierop betrekking hebbende metingen te worden overgedaan, zonder kosten voor de klant. De herhaling van de metingen gebeurt slechts nadat het laboratorium heeft aangetoond dat het de analysetechniek beheerst. De criteria die voor de beoordeling van de resultaten van de proeven worden gebruikt, worden v��r de proef vastgelegd.
TITEL 2. [1 - Kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
----------
(1)<KB 2023-07-02/02, art. 3, 024; Inwerkingtreding : 28-07-2023>
```

### wellbeing-at-work-code-2017 p-a5fd3ec382825d0f223e9879 (cited by lk-92ff03ca-5948-4b56-991a-df9ad8c525c9)

```text
Art. VI.1-47. Indien de aanwezigheid van ��n of meer agentia in de vorm van gas, damp of deeltjes in suspensie in de lucht op de arbeidsplaats niet kan worden uitgesloten, moet er een beoordeling van de situatie worden uitgevoerd om vast te stellen of de grenswaarden worden nageleefd.
Bij deze beoordeling moeten er zorgvuldig gegevens worden verzameld over alle factoren die van invloed kunnen zijn op de blootstelling, bijvoorbeeld :
1� de gebruikte of voortgebrachte agentia;
2� de activiteiten, de technische uitrustingen en de fabricageproc�d�s;
3� de verdeling in de tijd en in de ruimte van de concentraties van de agentia.
```

### wellbeing-at-work-code-2017 p-aea4887fe9eb822efa3d7e31 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-63.De [1 preventieadviseur-arbeidsarts]1 bezorgt de werkgever [2 een door hem opgestelde en ondertekende]2 "Inentings- of tuberculinetestkaart" waaruit blijkt dat de werknemer voldaan heeft aan de verplichtingen voorgeschreven inzake de verplichte inentingen.
Deze kaart moet overeenstemmen met [2 het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]2.
De werkgever houdt voor elke betrokken werknemer de laatste drie inentingskaarten bij.
Die kaarten worden gevoegd bij de formulieren voor de gezondheidsbeoordeling bedoeld in boek I, titel 4, hoofdstuk V, afdeling 2.
Zij moeten te allen tijde ter beschikking van de [1 arts]1 sociaal inspecteur van de algemene directie TWW worden gehouden.
Wanneer de werknemer de onderneming verlaat, overhandigt de werkgever hem die kaarten opdat hij ze zou kunnen overleggen aan de arts die hem eventueel later opnieuw zal moeten inenten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 123, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2.-. Verplichte inentingen
Onderafdeling 1.-. Inenting tegen tetanus
```

### wellbeing-at-work-code-2017 p-d70f5c9d11185ed71d61ddcd (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-64-. Voor de toepassing van deze onderafdeling dient te worden verstaan onder:
1� antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;
2� basisinenting: een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin, waarvan de eerste twee worden uitgevoerd met een tussentijd van vier � acht weken en de derde, zes � twaalf maanden na de tweede inspuiting;
3� rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting.
```

### wellbeing-at-work-code-2017 p-50f132e517411d13cc3f2d94 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-65. In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen tetanus beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen tetanus ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers.
```

### wellbeing-at-work-code-2017 p-bc3bc507f3b3517f96362a78 (context by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. VI.1-33. Het is verboden in lijm oplosmiddelen te gebruiken die meer dan 1 volumeprocent koolstofdisulfide bevatten.
```

### wellbeing-at-work-code-2017 p-79646b20a768223b3f102023 (cited by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. VI.1-34. Het is verboden berylliumverbindingen te gebruiken bij de fabricage van verlichtingslampen, buislampen en fluorescerende schermen, alsmede bij elektronische buizen.
```

### wellbeing-at-work-code-2017 p-8f1b5c443e8eea0f3617b32a (context by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. VI.1-35.� 1. Het is verboden bij straalbewerkings- en ontzandingswerkzaamheden zand of andere korrels te gebruiken die meer dan 1% vrij [1 kristallijn]1 siliciumdioxide bevatten.
Voor de toepassing van deze bepalingen wordt verstaan onder :
1� stralen : het met grote snelheid spuiten van korrels van ��n of andere stof op voorwerpen, met het doel het oppervlak ervan te reinigen of te bewerken, met uitzondering van bewerkingen die tot doel hebben er een laag materie op aan te brengen;
2� ontzanden : van aanhangend zand ontdoen door het stralen van voorwerpen.
� 2. [1 Onverminderd de bepalingen van artikel VI.2-4, zijn de straalbewerkings- en ontzandingswerkzaamheden in open lucht, waarbij zand of andere korrels worden gebruikt die meer dan 1 % vrij kristallijn siliciumdioxide bevatten, evenwel niet verboden bij gebruik van straalbewerkingsproc�d�s met inherent watergebruik.]1
� 3. [1 ...]1
----------
(1)<KB 2019-06-17/06, art. 1, 010; Inwerkingtreding : 01-08-2019>
HOOFDSTUK VIII. [1 - Productie en gebruik met interne registratieplicht]1
----------
(1)<KB 2018-02-07/05, art. 4, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-c383ec9a53865e4d5f9c24d6 (context by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. V.7-41. Wanneer tijdens de duurtijd van de afwijking, hetzij de werkgever, hetzij de met het toezicht belaste ambtenaar, vaststelt dat de omstandigheden die de afwijking rechtvaardigden, ophouden te bestaan, stellen zij hiervan de leidend ambtenaar HUA, onverwijld schriftelijk in kennis.
Nadat, in voorkomend geval, de werkgever werd gehoord, wordt de verleende toelating tot afwijking opgeheven.
De werkgever wordt in kennis gesteld van de gemotiveerde beslissing tot opheffing van de afwijking.
BOEK VI. [1 - Chemische, kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
----------
(1)<KB 2023-07-02/02, art. 1, 024; Inwerkingtreding : 28-07-2023>
TITEL 1. - CHEMISCHE AGENTIA
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-47958023bd3d7e37e64a6fc3 (cited by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. VI.1-1. Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn.
```

### wellbeing-at-work-code-2017 p-eb446d9983ddbdc858c89cf8 (context by lk-95c8a943-6636-4856-a1e1-ba1f51490358)

```text
Art. VI.1-2. Deze titel doet geen afbreuk aan de bepalingen betreffende chemische agentia waarop maatregelen voor stralingsbescherming van toepassing zijn uit hoofde van het algemeen reglement ioniserende stralingen.
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-41b2119d0d8d65b66f98d5fd (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-27.[1 � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6dccb877eb938803f29b85c (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.3-28.[1 � 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, � 1, eerste lid, � 2, eerste lid en � 3, raadpleegt de werkgever zijn Comit� en de betrokken werknemers.
� 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1� de preventieadviseur-arbeidsarts;
2� de preventieadviseur arbeidsveiligheid;
3� het Comit�, opgericht in zijn onderneming.]1
----------
(1)<KB 2025-12-19/29, art. 18, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. - Register
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c033d484843fbeb0de0a350c (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 16. In artikel VI.3-25 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "4.4 van de norm NBN T96-102" vervangen door de woorden "7.2 van de norm NBN ISO 14966:2021";
2° het artikel wordt aangevuld met een lid, luidende:
"In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9a723a8595af7de13e4cb034 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 17. Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-27.- § 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
§ 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initiële melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
§ 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
§ 4. Voor de meldingen bedoeld in § 1, § 2, eerste lid en § 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9126bfae06f532f812220500 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. 18. Artikel VI.3-28 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-28.- § 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, § 1, eerste lid, § 2, eerste lid en § 3, raadpleegt de werkgever zijn Comité en de betrokken werknemers.
§ 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1° de preventieadviseur-arbeidsarts;
2° de preventieadviseur arbeidsveiligheid;
3° het Comité, opgericht in zijn onderneming.".
```

### wellbeing-at-work-code-2017 p-978a7f39c401646ab7c828c8 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.4-3.Enkel de ondernemingen erkend volgens de bepalingen van [2 dit hoofdstuk]2 mogen de benaming "Onderneming voor asbestverwijdering erkend door de [1 FOD Werkgelegenheid]1" dragen en sloop- of verwijderingswerkzaamheden [2 ...]2 verrichten.
[2 ...]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 42, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Erkenningsvoorwaarden]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-255f3e3cc540e047213b6c92 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.4-4.[1 Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden]1 :
1� [1 een onderneming zijn, opgericht]1 in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� het bewijs leveren dat hij een kwaliteitsborgingsysteem toepast dat voldoet aan de volgende voorwaarden :
a) beantwoorden aan de bepalingen vermeld in bijlage VI.4-1;
b) en gecertificeerd zijn door :
- een instelling, geaccrediteerd volgens de norm NBN EN ISO/IEC 17021 overeenkomstig boek VIII, titel 2 van het Wetboek van economisch recht van 28 februari 2013,
- of een instelling, geaccrediteerd door een instelling die medeondertekenaar is van de akkoorden van wederzijdse erkenning van de "European Cooperation for Accredition" voor de sector "kwaliteitsmanagementsystemen".
Het in het eerste lid bedoelde bewijs wordt geleverd door een certificaat, afgeleverd door een in het eerste lid, b), bedoelde geaccrediteerde certificatie-instelling;
3� aantonen over de technische en organisatorische onderlegdheid te beschikken om, wat betreft de gekozen soorten technieken voor sloop- of asbestverwijderingswerken [1 vermeld in de aanvraag]1, het referentieel te kunnen naleven bedoeld in bijlage VI.4-2;
4� [1 zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;]1
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
[1 7� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8� indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7� inzetten, waarbij de opleiding van minstens ��n persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, � 1;
9� indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10� geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11� indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12� de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.]1
----------
(1)<KB 2025-12-19/29, art. 43, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-1cd3cdbc6e3098192a3d1c97 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Afdeling 3. [1 - Erkenningsprocedure]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### fps-asbestos-amendment-guidance p-709125ebd270c58bde7f4280 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Aanpassing van de asbestregelgeving
Gepubliceerd op
30 december 2025
in
Theme
Welzijn op het werk
Het Koninklijk besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest werd op 30 december 2025 gepubliceerd in het Belgisch Staatsblad.
Dit KB zet de bepalingen van Richtlijn (EU) 2023/2668 tot wijziging van Richtlijn 2009/148/EG betreffende de bescherming van werknemers tegen de risico’s van blootstelling aan asbest op het werk, om in nationaal recht.
De belangrijkste wijzigingen zijn de stapsgewijze verlaging van de grenswaarde voor beroepsmatige blootstelling voor asbest en de verandering van de meettechniek:
De huidige beroepsblootstellingsgrenswaarde wordt in eerste instantie verlaagd naar 0,01 vezel per cm³;
Vanaf 21 december 2029 wordt deze verder verlaagd naar 0,002 vezel per cm³;
Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie.
De invoering van deze nieuwe grenswaarden en meetmethode vereiste verdere aanpassingen in de regelgeving, onder meer rond persoonlijke beschermingsmiddelen en meet-technische aspecten.
Naast deze wijzigingen zijn ook andere onderdelen van de regelgeving aangepast:
Er worden kwaliteitsvereisten ingevoerd voor inventariseerders, en bij het beheer van aanwezig asbest wordt expliciet benadrukt dat verwijdering prioriteit krijgt.
De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier.
Voor opleidingen wordt de focus op de kenmerken van het beroep expliciet vermeld, en organisatoren van opleidingen voor asbestverwijderaars worden opgenomen in een lijst op de FOD-website, mits ze voldoen aan voorwaarden i.v.m. inhoud, infrastructuur en expertise van de opleiders.
Ook ondernemingen die eenvoudige handelingen uitvoeren, worden opgenomen in een overzichtslijst op de FOD-website. De praktische aanbevelingen voor gezondheidstoezicht worden uitgebreid, onder meer met aanvullende asbestgerelateerde ziekten.
Tot slot voorziet een nieuw hoofdstuk ‘Aanpassing aan de stand van de techniek’ in de mogelijkheid om nieuwe, betere en eenvoudigere werkwijzen toe te kunnen passen, ook wanneer die (nog) niet volledig in de huidige regels passen, mits ze eerst grondig gevalideerd worden, bijvoorbeeld via een proefwerf.
Het KB trad in werking op 22 december 2025. Lees de volledige tekst van het KB op de website van het Belgisch Staatsblad.
```

### fps-asbestos-amendment-guidance p-9bc77f7408d24f10ad4a7288 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
De regelgevende teksten inzake asbest en de toelichting hierover op de website zullen zo snel mogelijk worden aangepast.
Om de implementering van deze regelgeving te faciliteren, heeft de Europese Commissie nieuwe richtsnoeren gepubliceerd. De tekst van de richtsnoeren kan geraadpleegd worden via de volgende link: Guidelines for managing asbestos related health and safety risks at work .
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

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
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### wellbeing-at-work-code-2017 p-45a98a69b63c4a1f4588852e (context by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4)

```text
Art. VI.4-5.� 1. [1 De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de [2 algemene directie]2 HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
� 2. De aanvraag vermeldt [1 inzonderheid]1 de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft.
� 3. [1 ...]1
----------
(1)<KB 2024-05-12/20, art. 116, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-b57d005042e78362282c4565 (context by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-27.De werkgever draagt er zorg voor dat het Comit� en de betrokken werknemers worden voorzien van :
1� de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens, en dat ze opnieuw op de hoogte worden gebracht telkens wanneer een verandering op de arbeidsplaats een wijziging van die gegevens ten gevolge heeft;
2� informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden, de risico's voor [2 het welzijn]2, desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;
3� opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;
4� toegang tot elk veiligheidsinformatieblad bedoeld in artikel 31 van Verordening (EG) nr. 1907/2006, in het koninklijk besluit van 7 september 2012 tot vaststelling van de taal op het etiket en op het veiligheidsinformatieblad van stoffen en mengsels, en tot aanwijzing van het Nationaal Centrum ter voorkoming en behandeling van intoxicaties als orgaan bedoeld in artikel 45 van Verordening (EG) nr. 1272/2008, en tot de informatie bedoeld in artikel 7 van de wet van 21 december 1998 betreffende de productnormen ter bevordering van duurzame productie- en consumptiepatronen en ter bescherming van het leefmilieu, de volksgezondheid en de werknemers, en verkregen van de leverancier. Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit� wordt hen hiervan een afschrift bezorgd;
5� het verslag van de metingen bedoeld in artikel VI.1-57.
Deze voorlichting :
1� wordt verstrekt op een wijze die past bij de uitslag van de in de artikelen VI.1-6 tot VI.1-10 bedoelde risicoanalyse : van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie, afhankelijk van de aard en de omvang van het risico dat is gebleken bij de in voornoemde bepalingen voorgeschreven risicoanalyse;
2� wordt steeds aangepast aan gewijzigde omstandigheden.
[1 Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006.]1
----------
(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (cited by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-13d6e78420fd594f5ab08b8f (context by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-29. Om te voorkomen dat werknemers door bepaalde chemische agentia of bepaalde werkzaamheden waarbij chemische agentia worden gebruikt, worden blootgesteld aan risico's voor hun gezondheid, zijn het produceren, vervaardigen of gebruiken op het werk van de in bijlage VI.1-3 vermelde chemische agentia, alsmede de aldaar vermelde werkzaamheden, verboden voor zover aangegeven in genoemde bijlage.
```

