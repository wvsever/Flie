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
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef

- inputSha256: `d07d96dd1f4420c8fce7c8a62f6ffef846e789197c0ede9838c537c612a81126`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef","kind":"obligation","title":"Cleaning/maintenance presence registration: a contractor or subcontractor engaging a self-employed person ensures that person holds a compatible registration means, otherwise supplies one or contractually provides another registration method; a contractor working in person is responsible for its own compatible means (Programme Act 26 December 2022, art. 37, second to fourth paragraphs)","actor":{"text":"A contractor or subcontractor that engages a self-employed person for cleaning and/or maintenance activities at a workplace within the chapter; and a contractor that itself performs such activities in person.","evidenceIds":["e1","e3"]},"action":{"text":"The contractor or subcontractor engaging a self-employed person must make sure that the self-employed person holds a registration means compatible with the registration device at the workplace; if not, it must either supply one or contractually provide that it will carry out the self-employed person's registration through another registration method referred to in art. 24, section 1, first paragraph, 2°. A contractor that itself performs maintenance and/or cleaning activities in person bears responsibility for a registration means compatible with the registration device used at the workplace.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned only where it performs or engages such cleaning or maintenance activities.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","The 'other registration method' of art. 24, section 1, first paragraph, 2° is recorded in lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91 (not linked as a typed edge here).","Sanction: social-penal-code-2010 art. 137/3, 1° (passage p-f4757ca2ab640871041b1e6b) punishes contractors and subcontractors, their appointees or agents with a level 3 sanction for a breach of art. 37, second, third and fourth paragraphs, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","Not split further: the second to fourth paragraphs share the contractor/subcontractor as duty bearer and the same sanction line (art. 137/3, 1°); the fourth paragraph (contractor working in person) is kept here as the contractor's own-means duty.","Negative scenario: a contractor that engages only employees (no self-employed person) and does not itself work in person has no duty under these paragraphs; the employer duty of the first paragraph is in lk-d140d99d-3fec-496c-8de5-c319a92e287b.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which an independent Opus review (run-lr5-opus-spot-f19d2c23-a) found joined three duty bearers with different triggers and sanctions; this successor keeps only the contractors' and subcontractors' duties of art. 37, second to fourth paragraphs (sanction art. 137/3, 1°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the action now states the art. 37 fourth-paragraph duty of the contractor working in person, which the original named as actor but omitted from the action (both reviews, COVERAGE MINOR)."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1","e3"],"note":"Atomic successor: the contractors' and subcontractors' duties under art. 37, second to fourth paragraphs, which the original combined with the employer's and the user's duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d140d99d-3fec-496c-8de5-c319a92e287b

- inputSha256: `f9a361153d668dd9000918ffdfdd27d1debf3234b97e95a386127cc904745f23`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "2aeb25073b8008d7f107ecf3111950077b215cfa7dcdf7aa298db3ff776f6a47"}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (context), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d140d99d-3fec-496c-8de5-c319a92e287b","kind":"obligation","title":"Cleaning/maintenance presence registration: the employer delivers to its employees a registration means compatible with the device used at the workplace (Programme Act 26 December 2022, art. 37, first paragraph)","actor":{"text":"An employer that, as contractor or subcontractor, itself performs cleaning and/or maintenance activities within art. 22, 2° (art. 23, 2°), towards its employees who carry out those assignments for it (art. 23, 1°).","evidenceIds":["e1","e3"]},"action":{"text":"Is responsible for delivering to its employees a registration means that is compatible with the registration device used at the workplace.","evidenceIds":["e1"]},"conditions":[{"text":"The chapter, and so this duty, applies to employers that in the capacity of contractor or subcontractor perform cleaning and/or maintenance activities (art. 23, 2°), and to the employees carrying out assignments for those employers (art. 23, 1°); presence at a workplace where another undertaking performs such activities does not by itself make an employer the bearer of this duty. The scope is recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8.","evidenceIds":["e3"]},{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned by this employer duty only where it itself performs such cleaning or maintenance activities as contractor or subcontractor (art. 23, 2°); engaging another firm to perform them does not make it the bearer of this duty.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","Sanction: social-penal-code-2010 art. 137/3, 2° (passage p-f4757ca2ab640871041b1e6b) punishes the employer, its appointee or agent with a level 3 sanction for a breach of art. 37, first paragraph, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","For temporary agency workers the employer's presence-registration duties rest on the user (art. 39); see lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61.","Negative scenario: a construction company whose workers renovate a building where an unrelated firm performs the cleaning or maintenance, and which itself performs no cleaning or maintenance activity within art. 22, 2° as contractor or subcontractor, is not bound by art. 37, first paragraph; its construction-site attendance falls under the separate Checkinatwork regime.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which an independent Opus review (run-lr5-opus-spot-f19d2c23-a) found joined three duty bearers with different triggers and sanctions; this successor keeps only the employer's duty of art. 37, first paragraph (sanction art. 137/3, 2°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: narrowed the actor, the scope limitation and the negative scenario from the workplace to the employer that itself performs art. 22, 2° activities as contractor or subcontractor, after the FINAL_REVIEW findings (run-lr5-opus-spot-fin-a, run-lr5-opus-spot-fin-b); added art. 23 (passage p-b4dba33c250c01ca9294a416, evidence e3) as a condition and a DEPENDS_ON edge to the scope record lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8. Existing quotations are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1"],"note":"Atomic successor: the employer's duty under art. 37, first paragraph, which the original combined with the contractors' duties and the user's duties."},{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e3"],"note":"Art. 23, 2° limits the chapter, and so the art. 37 first-paragraph duty, to employers that perform cleaning and/or maintenance activities as contractor or subcontractor; the scope is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37, Art. 23. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61

- inputSha256: `a5ac05d21b7bcb51971781d225316712e495ec9908975bf4316aa4f873d22050`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (cited), programme-act-2022-12-26/p-62be14c5f6fd6727c6ce4bb3 (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61","kind":"obligation","title":"Cleaning/maintenance presence registration: for temporary agency workers the employer's presence-registration duties under the chapter rest on the user (Programme Act 26 December 2022, art. 39, with art. 19 of the Act of 24 July 1987)","actor":{"text":"The user (gebruiker) to whom temporary agency workers are made available, for the presence-registration obligations that under the chapter would rest on the employer of those workers.","evidenceIds":["e1"]},"action":{"text":"Bears, in accordance with art. 19 of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users, the presence-registration obligations that under the chapter rest on the employer.","evidenceIds":["e1"]},"conditions":[{"text":"During the period in which the temporary agency worker works at the user (art. 19, first paragraph, of the Act of 24 July 1987).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned only where a presence-registration duty rests on an employer under the chapter, i.e. for cleaning or maintenance activities performed as contractor or subcontractor (art. 23, 2°); engaging another firm to perform them does not by itself create such a duty.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Art. 39 transfers the employer's presence-registration duties under the chapter as a whole; it does not list them. They include at least the art. 37, first paragraph duty recorded in lk-d140d99d-3fec-496c-8de5-c319a92e287b. No typed edge is added because the set of transferred duties is not enumerated in the text.","Art. 39 cites the 1987 Act by its full title, which also covers making workers available to users, but refers to its art. 19, which speaks of the temporary agency worker (uitzendkracht). Whether workers made available outside temporary agency work (arts. 31-32 of that Act) are covered was not verified and remains unknown.","Art. 39 has no own sanction line in social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b); how a user's breach of a transferred employer duty is sanctioned was not verified.","Cross-check 2026-12-08 (guidance, not law): rsz-ciao-who passage p-1a5c618601d342f94901b74c says organisations using an agency worker must make the registration means available to that worker and/or fix the registration method by contract. It settles nothing beyond art. 39.","Negative scenario: a construction company that uses temporary agency workers for renovation work in a building where an unrelated firm performs the cleaning is not concerned by this transfer, because no presence-registration duty rests on an employer under the chapter for that renovation work; nor is a company that uses no temporary agency workers.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which an independent Opus review (run-lr5-opus-spot-f19d2c23-a) found joined three duty bearers with different triggers and sanctions; this successor keeps only the user's duties for temporary agency workers under art. 39 (with temporary-work-act-1987 art. 19, evidence e2 added). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: removed the place-based reading from the actor, the scope limitation ('performs or engages') and the negative scenario after the FINAL_REVIEW finding (run-lr5-opus-spot-fin-b): art. 39 transfers only duties that rest on an employer under the chapter (art. 23, 2°, programme-act-2022-12-26 passage p-b4dba33c250c01ca9294a416). Quotations are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-43d4c4a22fcd32381611ec58","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn,"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1"],"note":"Atomic successor: the user's duties under art. 39, which the original combined with the employer's and the contractors' duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e3","e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 39, Art. 19. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db569018-5d31-4d40-a247-49a71adc4ff6

- inputSha256: `1249f5a5f88ff6cc795fb717f0eae1b26953b2a307463da0f4d47e02f231b274`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), programme-act-2022-12-26/p-62be14c5f6fd6727c6ce4bb3 (cited), programme-act-2022-12-26/p-3763d4943f490eacf25d3347 (cited), programme-act-2022-12-26/p-a6f1cf9efffaf50b8edbdd93 (cited), programme-act-2022-12-26/p-d806d6b42985933bebc89ba2 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db569018-5d31-4d40-a247-49a71adc4ff6","kind":"financial","title":"Social Penal Code sanctions for cleaning/maintenance presence registration breaches (level 3 per person for contractors, level 1 for workers)","actor":{"text":"Contractors and subcontractors (and their appointees or agents); employers; and individual workers and natural-person employers/contractors who fail to register.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Infringements are detected, established and punished under the Social Penal Code; new article 137/3 punishes with a level 3 sanction breaches by contractors/subcontractors of articles 24, 34, 35, 36 and 37 second to fourth paragraphs, and by employers of article 37 first paragraph; new article 137/4 punishes with a level 1 sanction failure by workers (article 38 first paragraph) and by employers/contractors/subcontractors (article 38 second paragraph) to register.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"For level 3 infringements under article 137/3 the fine is multiplied by the number of persons concerned.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08: social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b) and art. 137/4 (passage p-c387356c0c7ff835bc958666) contain the inserted level 3 and level 1 offences, annotated in force 1 January 2024. Current force not certified.","Fine amounts (current statement; it replaces the cross-check lines of 8 to 10 December 2026 on art. 101 and the surcharges, which corrected one another). Social Penal Code art. 101 has two versions relevant here. (1) As replaced by subcontracting-act-2024-05-15 art. 45 (passage p-d65a1f4731be8238e6669c1e; Justel header p-1c1034a374b5e7dd7bf7ee48 gives entry into force 1 July 2024): level 1 is an administrative fine of EUR 10 to 100 and level 3 a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharges; rsz-checkinatwork-faq-2025-10-15 (passage p-3209cbd18bfc20410b12e240; guidance) gives these amounts. (2) As replaced by social-criminal-law-amendment-act-2026-03-16 art. 21 (passage p-5ed616d21d3cf9c0e780426d), shown in the consolidated social-penal-code-2010 (passages p-ff956e1f5040ea3564f20762, p-a82d57cfa4ba78d7371d4f6a): level 1 is an administrative fine of EUR 80 to 800 and level 3 a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000. Its art. 64 (passage p-439bc5a4d1330db3b847801d) brings arts. 2 and 21 into force with the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, which enter into force on 1 September 2026 (criminal-code-book-1-introduction-act-2024-02-29 art. 38, passage p-f0803676ea34e8a468ce19c1; criminal-code-book-2-introduction-act-2024-02-29 art. 119, passage p-ce2ef0664a868b7435acb04e), the date inserted by criminal-code-harmonisation-act-2026-03-30-ii arts. 252 and 253 (passages p-82f93da23d70421128814fe3, p-7a567d8a5cccb5ea499242aa), in force on 3 April 2026 under its art. 261 (passage p-556916083d80ee6504a7be6c). Surcharges: Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) applies the opdeciemen of art. 1, first paragraph, of the Act of 5 March 1952 to the Code's administrative fines; that article read seventy decimes until 31 January 2026, ninety decimes from 1 February 2026 (social-penal-code-aggravation-act-2025-12-19 art. 2, passage p-bb94911432f8080c435524d0; commencement under its art. 6, passage p-f41f154089c7bf345ae6da53, and Justel p-896b7e4c44bf199b92deda4b), and '2,5 opdecimes' from 1 September 2026 (social-criminal-law-amendment-act-2026-03-16 art. 2, passage p-c5d5cfd0758a573963a998bf; criminal-surcharges-act-1952-03-05 art. 1, passage p-ffcd467d4bd7204ab2e43494). No Act states the resulting factor; only parliamentary documents do (times 8, times 10 and times 1.25: chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218; chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f, p-974015060c968671e03cd479). On that reading, with surcharges, level 1 is EUR 80 to 800 until 31 January 2026 and EUR 100 to 1,000 from 1 February 2026, and level 3 is a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000 until 31 January 2026 and EUR 2,000 to 20,000 or 1,000 to 10,000 from 1 February 2026, under either version of art. 101 (own arithmetic). Criminal Code Book I art. 78 (passage p-2c025f9cf55afa75c207eb8e) multiplies by 8 the fines of special laws that set no level; the Act of 16 March 2026 art. 2, 3° and the Social Penal Code art. 101/3 it inserts (art. 24) point to the 2.5 opdecimes rather than art. 78 for the Social Penal Code, but no archived text says so in terms. Which version applies to a given infringement (the time of the facts or of the decision) is not settled by these texts. Only the level 3 fine of art. 137/3 is multiplied by the number of persons concerned, within the cap of art. 103 (passage p-1fa7b17269a71bb96f79837b, 'niet meer dan het honderdvoud van de maximumgeldboete'). Do not compute or display a payable amount. Current force not certified.","Art. 137/4 amendment (current statement; it replaces the round L line and its correction of 9 December 2026): social-criminal-law-amendment-act-2026-03-16 art. 36 (passage p-86b955e0403ba989e51f627b) amends art. 137/4: in 1° 'op het ogenblik waarop ze beginnen en eindigen', and in 2° the employer, contractor or subcontractor is punished for not registering 'op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats'; its art. 60 (passage p-635972b9950236b8a8a65ea2) rewrites art. 38, second paragraph, of the Programme Act of 26 December 2022 in the same words. Arts. 36 and 60 are not in the list of art. 64 (passage p-439bc5a4d1330db3b847801d), and the Act sets no date for them; the Justel annotation '(2)<W 2026-03-16/16, art. 36, 073; Inwerkingtreding : 11-04-2026>' is in social-penal-code-2010 passage p-4bf3b5a5ab08ff3195a6f141 (mechanically labelled 'Art. 38'), an annotation, not an archived instrument. The level 1 sanction itself is unchanged. Current force not certified.","LR5 improvement 2026-12-10: the eleven cross-check lines of 8 to 10 December 2026 on the fine amounts, surcharges and the art. 137/4 amendment, several of which stated as open what later lines settled (for example that the Acts of 5 March 1952 and 16 March 2026 were not archived), are consolidated into the two current statements above; no claim, evidence or conclusion changed."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-62be14c5f6fd6727c6ce4bb3","quote":"De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"Met een sanctie van niveau 3 wordt bestraft:"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 37, eerste lid, van de programmawet van 26 december 2022"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-a6f1cf9efffaf50b8edbdd93","quote":"Met een sanctie van niveau 1 wordt bestraft:"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"Voor de inbreuken, bedoeld in het eerste lid, wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 41, Art. 42. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffc013b2-8064-498f-a437-0b4dacf3c525

- inputSha256: `c5ed029dc062598adc418a731e029ac3732a0584e68829b8f5e5bb8d0d72f342`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a6f1cf9efffaf50b8edbdd93 (context), programme-act-2022-12-26/p-d806d6b42985933bebc89ba2 (cited), programme-act-2022-12-26/p-70d7191bfc0011badab1e12c (cited), programme-act-2022-12-26/p-6d311cecdd0f71971e2263d6 (cited), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (cited), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-1989-12-22/p-1386ec570b0bed86431693ee (context), programme-act-1989-12-22/p-fb0d4c05eddcce966b496d2d (cited), programme-act-1989-12-22/p-f16afc7718a07d68bc23f3b5 (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc013b2-8064-498f-a437-0b4dacf3c525","kind":"exception","title":"Presence registration in the RSZ database can relieve certain part-time worker record-keeping obligations","actor":{"text":"An undertaking applying the presence registration system of article 24 section 1 first paragraph of the Programme Act of 26 December 2022 for part-time workers.","evidenceIds":["e1"]},"action":{"text":"Article 157 first paragraph (keeping a copy or extract of the part-time employment contract) and article 159 third paragraph of the Programme Act of 22 December 1989 do not apply, and the presence registration system can replace the article 160 document of deviations from part-time schedules; for the application of the section of the 1989 Act to which these articles belong, the article 24 section 2 database is assimilated to the article 160 document.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"For article 157 first paragraph of the 1989 Act: the data of that first paragraph are stored in the RSZ database of article 24 section 2, and the copy or extract of the part-time contract can be presented electronically to social inspectors without delay on inspection.","evidenceIds":["e1","e5"]},{"text":"For article 159 third paragraph of the 1989 Act: the data of article 159 second paragraph are stored in the RSZ database of article 24 section 2.","evidenceIds":["e2","e6"]},{"text":"For the replacement of the article 160 document (article 164 second paragraph of the 1989 Act): the data of article 164 first paragraph are stored in the RSZ database of article 24 section 2, and, because the replacement applies 'under the conditions referred to above', the conditions a) to d) of article 164 first paragraph are also met: a) for each worker concerned the system holds the worker's identity, per day the start and end of work and the rest breaks, each recorded at the moment work starts and ends and at the start and end of each break, and the period the data relate to; b) it keeps the recorded data for that period and can be consulted by the part-time worker and by the officials supervising that section, under the conditions of article 166; c) the recorded data are kept under the conditions of articles 167 and 168; d) the union delegation can exercise its powers over the system and the recorded data in accordance with collective labour agreement no. 5 of 24 May 1971.","evidenceIds":["e3","e7","e8","e9","e10","e11","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","These provisions amend articles 157, 159, 164 and 169 of the Programme Act of 22 December 1989; read the consolidated 1989 Act (archived as programme-act-1989-12-22) for the obligations being disapplied. Applicability outside the cleaning/maintenance presence registration regime is not established.","Cross-check 2026-12-08: programme-act-1989-12-22 art. 157 (passage p-a2214e8810700ba60336c21a) shows the inserted exemption for undertakings using the art. 24 presence registration with data in the RSZ database, annotated in force 1 January 2024 (arts. 43 to 46 of this Act are likewise annotated in arts. 159, 164 and 169); the 1989 archive notes a text update to 30 December 2022 despite these later annotations. Current force not certified.","Cross-check 2026-12-08: part-time-deviation-control-royal-decree-1990-03-08 art. 1 (passage p-2f8add3f869fffaa15981b2b) sets the content of the article 160 document of the Programme Act of 22 December 1989, on the model annexed to the decree (the annex image is not reproduced in the archive, passage p-0c087fb2bcbde7a45a78364f): application period, date, the worker's name and register number, the worker's signature at the moment each article 161 entry is noted and the employer's signature at least once a week; Justel gives entry into force on 1 May 1990 (title passage p-98c8a2964647bc2ede0fc26c; art. 3, passage p-a6ff9e61e705c876178de8ba). This archived consolidated text is updated only to 30 June 2017 and contains no provision on presence registration, so the replacement of the article 160 document by the RSZ database rests on the Programme Act of 26 December 2022 alone; neither text archived says how the art. 1 signature requirements apply to registrations in the database. Current force not certified.","Cross-check 2026-12-08: the Gazette copy gazette-1990-03-16-part-time-control-decree is registered for manual review with no extracted passages, so the annexed model still cannot be read from an official archive copy. securex-part-time-control-document-form (passages p-e5a06e8558687963971ded40, p-fce720c7cc47a87cf3ef3084; social-secretariat form, not law) reproduces a version of the model, citing the royal decree of 8 March 1990 (Belgian Official Gazette of 16 March 1990): columns for date, name, register number, the deviation (work from/to, break from/to) and the worker's signature, with the employer's signature once a week; it says the document may be replaced by a time-tracking system under conditions it does not state, and keeps it for 5 years. It says nothing about presence registration in the RSZ database, so it does not settle how the art. 24 database replaces the document.","LR5 improvement 2026-12-10: the single condition (storage in the RSZ database) is split per article. The replacement of the article 160 document under article 164 second paragraph of the 1989 Act (inserted by article 45, passage p-6d311cecdd0f71971e2263d6) applies only 'Onder de hierboven bedoelde voorwaarden', so the cumulative conditions a) to d) of article 164 first paragraph (programme-act-1989-12-22 passage p-fb0d4c05eddcce966b496d2d) apply besides storage in the RSZ database; the assimilation of article 169 section 1 (passage p-63bfc0831ceebbe3c3c790cf) is limited to the application of that section of the 1989 Act. How the RSZ database meets conditions b) to d) in practice is not stated in the archived texts."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-d806d6b42985933bebc89ba2","quote":"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-70d7191bfc0011badab1e12c","quote":"Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6d311cecdd0f71971e2263d6","quote":"het bij artikel 160 bedoelde document vervangen"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-63bfc0831ceebbe3c3c790cf","quote":"worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-d806d6b42985933bebc89ba2","quote":"bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-70d7191bfc0011badab1e12c","quote":"op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-6d311cecdd0f71971e2263d6","quote":"Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem"},{"id":"e8","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :"},{"id":"e9","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze"},{"id":"e10","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166"},{"id":"e11","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168"},{"id":"e12","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e14","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e13","e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 44, Art. 45, Art. 46, Art. 164. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531

- inputSha256: `a27ea6bc0ddc28cedf51fe330e7242b4c7031068589a6cec6687fc59525c01cf`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "2aeb25073b8008d7f107ecf3111950077b215cfa7dcdf7aa298db3ff776f6a47"}`
- passages: programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531","kind":"exception","title":"Construction-site presence registration (Wellbeing Act Chapter V Section 4) does not apply to persons and activities under the cleaning/maintenance regime","actor":{"text":"Natural persons and activities referred to in article 23 of the Programme Act of 26 December 2022, that is persons performing, and the performance of, cleaning and/or maintenance activities as defined in article 22, 2° of that Act.","evidenceIds":["e1","e2"]},"action":{"text":"Section 4 of Chapter V of the Law of 4 August 1996 on wellbeing at work (the construction-site presence registration regime) does not apply to them; they fall under the cleaning/maintenance registration of Title 4 Chapter 1 instead.","evidenceIds":["e1"]},"conditions":[{"text":"The excluded activities are only cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative. Other works in immovable property, including building maintenance and repair outside that definition, are not excluded by article 47 and remain under Chapter V Section 4 of the Wellbeing at Work Act where its own conditions are met.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Flie's official attendance flow must determine per site and activity which regime applies; this proposition does not establish how mixed construction and cleaning/maintenance work is treated. Verify against the consolidated Wellbeing Act and official Checkinatwork guidance.","Cross-check 2026-12-08: RSZ guidance (rsz-checkinatwork-who-registers, passage p-eaf117bae389eaad25c77925, not law) states that cleaning and maintenance work under a declaration of works is registered IN and OUT in the CIaO application and no longer under the Checkinatwork IN registration. The consolidated welfare-act-1996 text archived does not itself mention the exclusion.","Cross-check 2026-12-08: rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a; guidance, not law) describes Checkinatwork registration for everyone performing works in immovable property 'with the exception of cleaning activities and certain activities in agriculture, horticulture and forestry that are explicitly excluded'; liantis-checkinatwork-postponement-2026-09-11 (passage p-21f732a0a8e2cc773b8ef4da, guidance) says the extended arrival and departure registration for works in immovable property excludes cleaning activities 'because it already applies there'. Both confirm the separation in guidance; neither text cites the legal provision for the exclusion.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d) describes IN and OUT registration for works in immovable property 'with the exception of cleaning activities' from 1 April 2027 and a separate cleaning registration since 1 September 2024 (passage p-6022d6527defab1c947d7bf2); its cleaning scope table lists cleaning before or after renovation works as in scope of the cleaning registration (passage p-fe9d97a5a9be092557970fc6). For a construction company, post-renovation cleaning may therefore fall under this cleaning regime rather than the construction regime, according to RSZ; this is guidance, and the consolidated welfare-act-1996 text archived does not itself state the exclusion. Current force not certified.","Cross-check 2026-12-09 (guidance, not law; rsz-checkinatwork-faq-2025-10-15 passages p-7c868be1bb51cd35745f94eb and p-22208fd269158bae3587fb95): on a mixed site RSZ applies the cleaning registration only to persons doing cleaning or maintenance, and Checkinatwork to the others where the sum of the main contracts on the same declaration of works reaches EUR 500,000. How the EUR 500,000 of art. 31bis § 2 is computed in law is not settled by this.","LR5 improvement 2026-12-15: the actor and a new condition now state that the exclusion reaches only cleaning and/or maintenance activities as defined in article 22, 2° (passage p-c5fc14d2c5c093cce4712085, as replaced by the Act of 5 November 2023, in force 3 December 2023) and the article 23 persons performing them, with a DEPENDS_ON edge to the scope record; the plain words 'cleaning and/or maintenance activities' could be read as excluding ordinary building maintenance from construction-site registration.","Negative scenario (LR5 improvement 2026-12-15): a construction company maintaining or repairing a building is not excluded from the construction-site registration by article 47 merely because the work is called maintenance; the exclusion applies only if the activity meets all three elements of article 22, 2°. Whether an activity falls within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 depends on that decree, which this record does not analyse; where unknown, the exclusion is unknown, not established."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e1","e2"],"note":"Art. 47 excludes 'de natuurlijke personen en activiteiten, bedoeld in artikel 23'; art. 23 and the art. 22, 2° definition that set those persons and activities are recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6","e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 47, Art. 23, Art. 22. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47

- inputSha256: `4a31b53503636e33dd564fd1baa3e3591d08ae0724887f863dd3e76073bf980e`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-1a5e583ca1e33c8240bfec05 (context), programme-act-2022-12-26/p-d8b8a222afec5e26b0043760 (cited), programme-act-2022-12-26/p-ca209c82208d6c4c58feabfc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47","kind":"deadline","title":"Commencement of the cleaning/maintenance presence registration chapter: royal decree date, at the latest 1 January 2024","actor":{"text":"Title 4 Chapter 1 of the Programme Act (I) of 26 December 2022.","evidenceIds":["e1"]},"action":{"text":"Enters into force on a date set by the King and at the latest on 1 January 2024.","evidenceIds":["e1"]},"timing":[{"text":"The Act was published in the Belgian Official Gazette on 30 December 2022; the archive lists entry-into-force dates of 30 December 2022, 1 January 2023, 9 January 2023 and 1 January 2024 for the Act as a whole.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","The royal decree fixing the commencement date was not found in the archive (search for 'programmawet van 26 december 2022' across sources). Cross-check 2026-12-08: the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, inserted by arts. 43 to 46) give 1 January 2024, the 'at the latest' date, as entry into force of those chapter provisions. The implementing decree cleaning-attendance-royal-decree-2024 is in force 1 September 2024. Current force not certified.","Contradiction (guidance against the statutory long-stop date): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2; RSZ guidance, not law) says registration of the start and end of activities and rest breaks has been mandatory 'since 1 September 2024' for each person carrying out certain cleaning activities. That is the entry into force of cleaning-attendance-royal-decree-2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0), whereas programme-act-2022-12-26 art. 48 (passage p-9e2f13afb8ba9725839187ef) reads 'Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.' and no commencement decree is archived; the Justel annotations giving 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b) reflect that long-stop date and are not an independent source. The page names programme-act-2022-12-26 title 4, chapter 1, arts. 22 to 48 and chapter 2, art. 49 as legal basis (passage p-bf2d5860fa9e4739d2bb0668). Guidance does not set a commencement; no archived text says how the registration duty operated between 1 January and 1 September 2024, which stays unresolved. Current force not certified. (corrected after the Fable review of 2026-12-08)","Contradiction (guidance against law): rsz-checkinatwork-faq-2025-10-15 (passage p-704ad14f90013fc9041292c9; RSZ FAQ of 15 October 2025) says a tolerance period ran to 30 April 2025 and that the measure 'definitively enters into force' on 1 May 2025. cleaning-attendance-royal-decree-2024 art. 13 gives 1 September 2024. A tolerance period is enforcement practice; it does not move a commencement date.","LR5 improvement 2026-12-10: this commencement point is the closed open question Q-89d39355-56ff-4e16-8cec-2414df53de89, settled by the project owner's decision D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2 of 6 December 2026 (chapter in force on 1 January 2024 under article 48; registration as specified from 1 September 2024 under cleaning-attendance-royal-decree-2024 art. 13). Do not reopen it without a new legal instrument."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-d8b8a222afec5e26b0043760","quote":"Publicatie: 30 december 2022"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-d8b8a222afec5e26b0043760","quote":"Inwerkingtreding :\n30 december 2022\n1 januari 2023\n9 januari 2023\n1 januari 2024"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 48. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37

- inputSha256: `c8eb66811964ccb4840f7070be0e106ba8c285bb0fad5b4e19b4b3b98a6849f5`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-2751d491bbf7b924a6bd4afb (context), programme-act-2022-12-26/p-d259e16e615a1422b00fd75e (cited), programme-act-2022-12-26/p-4f0bd50622b2b476eb55b328 (cited), programme-act-2022-12-26/p-9c3ebe1c323398280066b5aa (cited), programme-act-2022-12-26/p-e4eeb2ebe7d9cf77f0f8af24 (cited), programme-act-2022-12-26/p-226b9d07eee125c074146204 (context), programme-act-2022-12-26/p-1a5e583ca1e33c8240bfec05 (context), programme-act-2022-12-26/p-d8b8a222afec5e26b0043760 (cited), programme-act-2022-12-26/p-ca209c82208d6c4c58feabfc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37","kind":"financial","title":"Employer owes normal wage when it invokes temporary unemployment without valid ground (e.g. bad weather)","actor":{"text":"An employer that relies on articles 26, 49, 50, 51 or 77/4 of the Employment Contracts Act of 3 July 1978 not to provide work.","evidenceIds":["e1"]},"action":{"text":"Must pay the normal wage for the days on which there is in fact no suspension on those grounds (no force majeure, technical disruption, bad weather or economic lack of work); the National Employment Office (RVA/ONEM) may recover unduly paid gross benefits from the employer.","evidenceIds":["e1","e2"]},"timing":[{"text":"Chapter 3 (arts. 53-55) is in force from 1 January 2023 (art. 56); the archived Justel text, updated to 1 April 2026, shows no amendment of arts. 53-56. For 1 July to 31 December 2022, art. 55 keeps the worker's entitlement to the wage the employer still owes on the basis of art. 2 of the Act of 30 July 2022 on temporary unemployment, and lets RVA/ONEM recover the benefits unduly paid for that period that it has not yet recovered under art. 3 of that Act on the basis of art. 54 of the Programme Act.","evidenceIds":["e4","e5","e6","e7"]}],"quantities":[{"text":"The employer may withhold from the net wage owed the net amount of benefits it must repay to the RVA under article 54.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Title 4 Chapter 3 of the Programme Act of 26 December 2022, in force 1 January 2023 (art. 56) and unamended in the Justel text updated to 1 April 2026. Relevant to construction bad-weather temporary unemployment, but Flie must not decide eligibility; this proposition only records the employer consequence stated in articles 53-54.","LR5 improvement 2026-12-11: replaced the stale note that commencement and later amendments were not verified: art. 56 puts chapter 3 in force on 1 January 2023 and the Justel text updated to 1 April 2026 shows no amendment of arts. 53-56; added the transitional art. 55.","LR5 improvement 2026-12-11 (second round): corrected the reading of art. 55 (p-9c3ebe1c323398280066b5aa): the recovery for 1 July to 31 December 2022 is not kept under the Act of 30 July 2022; benefits 'nog niet werden teruggevorderd op basis van artikel 3' of that Act 'kunnen ... worden teruggevorderd op basis van artikel 54'. Only the wage still owed is tied to art. 2 of the 2022 Act."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-d259e16e615a1422b00fd75e","quote":"is de werkgever ertoe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke er geen sprake is van een schorsing van de uitvoering van de arbeidsovereenkomst"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-4f0bd50622b2b476eb55b328","quote":"De Rijksdienst voor Arbeidsvoorziening kan de aan de werknemer onrechtmatig betaalde brutosommen terugvorderen bij zijn werkgever"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-d259e16e615a1422b00fd75e","quote":"De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-e4eeb2ebe7d9cf77f0f8af24","quote":"Art. 56. Dit hoofdstuk treedt in werking op 1 januari 2023."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-d8b8a222afec5e26b0043760","quote":"tekstbijwerking tot 01-04-2026"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9c3ebe1c323398280066b5aa","quote":"voor de periode van 1 juli 2022 tot en met 31 december 2022 op basis van artikel 2 van de wet van 30 juli 2022"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-9c3ebe1c323398280066b5aa","quote":"die door de Rijksdienst voor Arbeidsvoorziening nog niet werden teruggevorderd op basis van artikel 3 van de wet van 30 juli 2022 houdende diverse bepalingen inzake tijdelijke werkloosheid, kunnen door de Rijksdienst voor Arbeidsvoorziening worden teruggevorderd op basis van artikel 54."},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-e4eeb2ebe7d9cf77f0f8af24","quote":"Art. 56. Dit hoofdstuk treedt in werking op 1 januari 2023."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 53, Art. 54, Art. 56, Art. 55."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8

- inputSha256: `1551ab5fe4051d332d6ddff45907318b0a128eb41a7086c3c1d78db6094ae56e`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-47597634d45b168bbc6e784a (context), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (cited), programme-act-2026/p-9d8091907b19bcb1f392e609 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8","kind":"amendment","title":"Social Penal Code art. 132/1 aligned with registration at each arrival and departure (Programme Act 2026, arts. 130 and 131)","actor":{"text":"The offence of art. 132/1 of the Social Penal Code concerning registration on the construction site.","evidenceIds":["e1"]},"action":{"text":"Art. 130 replaces the words 'en dagelijks registreert op de bouwplaats' with 'op de bouwplaats registreert bij elke aankomst en elk vertrek', aligning the penal provision with registration at each arrival and departure.","evidenceIds":["e1"]},"timing":[{"text":"Section 2 (Social Penal Code) enters into force on a date set by the King, and at the latest on 1 January 2027.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified. (corrected after the Fable review of 2026-12-08)","The rest of art. 132/1 is not in this source. Cross-check 2026-12-08: social-penal-code-2010 art. 132/1 (passage p-003709fc1eb89b6a2cc393ee; future version p-d8fab7e6a3a2eb27b5c68cf8 annotated in force 1 January 2027) punishes each person who presents on a site and does not register with a level 1 sanction, an administrative fine of EUR 80 to 800 under art. 101 (passage p-ff956e1f5040ea3564f20762). Art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3, which art. 127 repeals. Current force not certified.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD; quotes keep the extracted characters.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 130 and 131; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Neither liantis-checkinatwork-postponement-2026-09-11 nor rsz-dmfa-check-in-at-work mentions sanctions; the sanction level and fine in Social Penal Code art. 132/1 rest only on the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passages p-9f023fc84b0818ad77c1bd57, p-e01b3160d1def5dbaedfc178, p-ee8fc2c1e72eb88af9e1a09f, p-ee04b3b8141936e8c30f75e0 and p-4285dc389eb540e669b39235) quotes the then art. 132/1 (level 1 sanction), reports the minister's representative saying that level 1 corresponds to an administrative fine, that the fines are in practice mostly imposed on undertakings, and that the amendment should shift responsibility from employer to worker. The Council was divided: worker members read it as a purely technical change with no heavier liability for workers and employer duties kept (provide means, check that registrations happen); employer members said a full rewording of arts. 31bis to 31octies would be needed to shift responsibility. The adopted art. 130 only adds 'at each arrival and each departure'; how inspectors will apply art. 132/1 is not settled by any archived text.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131, shows no sanction date, and none of the bill, reports or adopted texts is archived. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Unsettled (Fable review 2026-12-08): the amount actually payable is not settled by the archive. social-penal-code-2010 art. 102 (passage p-739c3b86722262f5c7dc1e2f) says 'De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit Wetboek', and no archived copy of that Act of 5 March 1952 or of the Act of 16 March 2026 that replaced art. 101 (passage p-a82d57cfa4ba78d7371d4f6a, annotated in force 1 September 2026) was found by search. Do not display the fine figures stated here as the payable fine.","Cross-check 2026-12-09 (round L): the Fable 'Unsettled' line is partly answered, because both Acts it names are now archived. social-criminal-law-amendment-act-2026-03-16 art. 21 (passage p-5ed616d21d3cf9c0e780426d) is the replacement of Social Penal Code art. 101 that the consolidated social-penal-code-2010 shows (level 1: administrative fine EUR 80 to 800; level 2: criminal fine EUR 400 to 4,000 or administrative fine EUR 200 to 2,000; level 3: criminal fine EUR 1,600 to 16,000 or administrative fine EUR 800 to 8,000; level 4: criminal fine EUR 4,800 to 56,000 or administrative fine EUR 2,400 to 28,000, besides non-financial penalties). Its art. 2 (passage p-c5d5cfd0758a573963a998bf) replaces 'negentig decimes' by '2,5 opdecimes' in art. 1 of the Act of 5 March 1952, and criminal-surcharges-act-1952-03-05 art. 1 (passage p-ffcd467d4bd7204ab2e43494, Justel text updated to 1 April 2026) now reads that criminal fines are 'met [2,5 opdecimes] verhoogd', annotated W 2026-03-16/16, art. 2, in force 1 September 2026. Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) applies those opdeciemen to the Code's administrative fines and requires the decision to state the resulting 'vermenigvuldiging'. Neither Act writes the surcharge as a percentage or multiplier: read as 2.5 tenths of the fine it would give the fine times 1.25 (level 1: administrative fine EUR 100 to 1,000), but that conversion is not stated in the archived texts. Commencement: art. 64 (passage p-439bc5a4d1330db3b847801d) brings arts. 2 and 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force; those Acts are not archived (no source found in the source list for the Criminal Code of 29 February 2024), so the date 1 September 2026 rests only on Justel annotations (header of the amending Act, passage p-8e1f8f4f0c2455479839cf89, and the art. 1 annotation of the 1952 Act), not on an archived legal instrument. Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-09 (round M): the commencement point left open in the round L line above is now answered by archived law texts. The Acts of 29 February 2024 introducing Books I and II of the Criminal Code are archived as criminal-code-book-1-introduction-act-2024-02-29 and criminal-code-book-2-introduction-act-2024-02-29 (Justel texts updated to 2 April 2026). Book I art. 38 (passage p-f0803676ea34e8a468ce19c1) reads 'Deze wet treedt in werking [op 1 september 2026]', the date inserted by the Act of 30 March 2026, art. 252, with exceptions only for Criminal Code arts. 42 and 46 and certain paragraphs of arts. 47, 48, 49 and 57; Book II art. 119 (passage p-ce2ef0664a868b7435acb04e) reads 'Deze wet treedt in werking [op 1 september 2026]', inserted by the Act of 30 March 2026, art. 253. Read with social-criminal-law-amendment-act-2026-03-16 art. 64 (passage p-439bc5a4d1330db3b847801d), arts. 2 and 21 of the Act of 16 March 2026 (the '2,5 opdecimes' and the replaced Social Penal Code art. 101 amounts) take effect on 1 September 2026 on these archived texts; the date no longer rests on Justel annotations only. The Act of 30 March 2026 that inserted those dates is not itself archived; its wording is seen only as consolidated. The multiplier is still not stated: no archived text writes '2,5 opdecimes' as a percentage or factor. Book I art. 78 (passage p-2c025f9cf55afa75c207eb8e) multiplies the fines of special criminal laws whose penalty is not described as a level 1 to 8 by 8, and applies the opdeciemen of the Act of 5 March 1952 only to facts before the Code's commencement; whether art. 78 reaches the Social Penal Code's own sanction levels, or its administrative fines, is not stated in the archived texts. Do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09 (round N): this settles the statement above that the Act of 30 March 2026 is not itself archived: it is archived as criminal-code-harmonisation-act-2026-03-30-ii (Justel text, Act of 30 March 2026 harmonising the statutory provisions of Justice with the Criminal Code of 29 February 2024 II, published 2 April 2026). Art. 252 (passage p-82f93da23d70421128814fe3) replaces, in art. 38, first paragraph, of the Act of 29 February 2024 introducing Book I, the words 'twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad' by 'op 1 september 2026'; art. 253 (passage p-7a567d8a5cccb5ea499242aa) does the same in art. 119 of the Act introducing Book II. This confirms the 1 September 2026 date from the amending act itself. Its art. 260 (passage p-2f450eb4081d519fbb0c02ac) brings the act into force on the commencement date of Books I and II, except chapters 44 to 49 (which contain arts. 252 and 253) and art. 254; the commencement of those excepted provisions is not stated in that article. The multiplier and the reach of Book I art. 78 remain open as stated above. Do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09 (correction after the second Fable review): the round N line above overlooks art. 261 of criminal-code-harmonisation-act-2026-03-30-ii (passage p-556916083d80ee6504a7be6c): 'Hoofdstukken 44 tot 49 en artikel 261 treden in werking op de dag die volgt op de datum van de publicatie van deze wet.' The act was published on 2 April 2026 (Justel header), so arts. 252 and 253 took effect on 3 April 2026, which matches the Justel annotations in the Acts introducing Books I and II. The commencement of the provisions that insert 'op 1 september 2026' is therefore stated in the act itself. Current force not certified.","Cross-check 2026-12-09 (addition after the second Fable review): three archived provisions bear on the reach of Book I art. 78 and are not mentioned above. social-criminal-law-amendment-act-2026-03-16 art. 2, 3° (passage p-c5d5cfd0758a573963a998bf) inserts in art. 1 of the Act of 5 March 1952 that art. 78, § 1, second paragraph applies 'voor de bijzondere wetten en reglementen die geen strafniveau bepalen'; its art. 24 inserts Social Penal Code art. 101/3, which equates the Code's levels 2 and 3 with level 1 and its level 4 with level 3 of the Criminal Code for the application of Book I; and Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) refers for administrative fines to 'artikel 1, eerste lid' of the 1952 Act, the paragraph that holds the 2.5 opdecimes. These point towards the 2.5 opdecimes, not the multiplication by 8, for the Social Penal Code, but no archived text says so in terms, and none states the multiplier. The only archived text on the arithmetic is guidance for the earlier regime (fps-employment-basic-safety-training-faq, passage p-b834f2e416b68acac4200dbb: times 8 in 2023, times 10 from 1 February 2026). Unsettled; do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09 (law and parliamentary documents; social-penal-code-aggravation-act-2025-12-19, chamber-doc-56-1373-001 to -004): this narrows the 'Unsettled' multiplier point above. Law: the Act of 19 December 2025 art. 2 (passage p-bb94911432f8080c435524d0) replaced 'zeventig' by 'negentig' in art. 1 of the Act of 5 March 1952, in force under its art. 6 (passage p-f41f154089c7bf345ae6da53) on the first day of the month after ten days from the day after publication; Justel gives publication on 30 December 2025 and commencement on 1 February 2026 (passage p-896b7e4c44bf199b92deda4b). The Act of 16 March 2026 art. 2 then replaced 'negentig decimes' by '2,5 opdecimes' (Gazette copies social-criminal-law-amendment-act-2026-03-16-gazette-nl passage p-76e0edef65b72959877512c9 and -gazette-fr passage p-979bd600fe4d5bc508228099 agree with the Justel copy) and did not amend Social Penal Code art. 102 or 103. Not law but explicit: the memorandum (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218) says the 2.5 opdecimes mean 'de bedragen met 1,25 worden vermenigvuldigd', and the minister (chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f, p-974015060c968671e03cd479) says 90 opdeciemen correspond to factor 10 from 1 February 2026 and that 2.5 opdeciemen add 25 % to amounts already multiplied by 8; the Council of State's proposal to write times ten into arts. 101 and 101/1 and repeal art. 102 (passages p-16406afd660d766fdfd4b11c, p-b989d40f4018b0580352cce5) was not followed. On that reading the level 1 administrative fine of EUR 80 to 800 becomes EUR 100 to 1,000 with surcharge from 1 September 2026. The factor is stated only in parliamentary documents, not in an Act; the rule for facts before 1 February 2026 or before 1 September 2026 is not in the adopted text (the memorandum's '8 april 2026' is superseded). Bill against adopted law: the bill read 'zeventig decimes' (passage p-99fe9de7b0954a934f8ee08b), the adopted text and the Act 'negentig decimes' (chamber-doc-56-1373-003-social-penal-code-text-adopted passage p-9bc887db5fcfb69012ccd3c9). Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): this answers in part the round J statement that the bill and reports are not archived. Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment. Documents 028, 037 and 042 are not archived, so the renumbering rests on the identical wording and that footnote.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-10 (law; subcontracting-act-2024-05-15 art. 45, passage p-d65a1f4731be8238e6669c1e; Justel header p-1c1034a374b5e7dd7bf7ee48): the Act of 15 May 2024 art. 45 replaced Social Penal Code art. 101, and Justel gives that Act as in force on 1 July 2024 (published 21 June 2024). Its amounts, before surcharges, applied until art. 101 was replaced again from 1 September 2026: level 1 is an administrative fine of EUR 10 to 100. With seventy decimes (times 8, until 31 January 2026) that is EUR 80 to 800, and with ninety decimes (times 10, from 1 February to 31 August 2026) EUR 100 to 1,000 (own arithmetic), the same as the amounts from 1 September 2026 with 2,5 opdecimes if these are read as times 1.25, as the memorandum reads them (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218); that factor too is stated only in parliamentary documents. The Cross-check 2026-12-09 line on the Acts of 19 December 2025 and 16 March 2026 above gives no range for the period before 1 September 2026; this line adds it from the text of art. 45. Multiplying by 8 and by 10 reads the decimes as tenths (1 + 70/10, 1 + 90/10), which the minister states in chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f and p-974015060c968671e03cd479; no Act states the factor. Which version applies to a given infringement (the time of the facts or of the decision) is not settled by these texts. Do not display a payable amount as settled. Current force not certified. (Corrected after the Fable review of 10 December 2026.)","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are now saved. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). This completes the chain from bill to Act that the Cross-check 2026-12-09 line on the bill and committee report above based on the wording and a footnote; art. 130 of document 037 has the wording of art. 130 of the Act (passage p-f7a1a6dec8af4551c2b74058). It changes no rule. (Corrected after the Fable review of 10 December 2026.)"],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"worden de woorden \"en dagelijks registreert op de bouwplaats\" vervangen door de woorden \"op de bouwplaats registreert bij elke aankomst en elk vertrek\""},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 130, Art. 131."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61

- inputSha256: `7bba8340fc48b759d6c1c17ceeb366a3997d2ab4e3504e4656312ab03b325624`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61","kind":"definition","title":"Royal decree of 27 December 2007, article 26, § 3: residual list of an employer's own social debts (referring §§ 1 to 2/1 repealed; not the art. 30bis definition)","actor":{"text":"Employer whose own social debts are listed in article 26, § 3, of the royal decree; the paragraphs of article 26 that used this list (§§ 1, 2 and 2/1) are repealed from 1 April 2019.","evidenceIds":["e1"]},"action":{"text":"For the decree, an employer's own social debts consist of social security contributions; the contribution surcharge, fixed indemnities and late-payment interest under the Act of 27 June 1969 (articles 28, 29, 29bis and 30); the fixed indemnity of article 38, § 3quater, of the Act of 29 June 1981; and any judicial costs. This list covers only RSZ items and is not the statutory definition used for withholding and joint liability under article 30bis of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","Article 26, §§ 1, 2 and 2/1, to which § 3 originally related, are shown as repealed by the Act of 21 December 2018 (in force 1 April 2019). Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 3 (p-2e81f493b150b2b7a3791242) itself defines 'eigen sociale schulden' as sums that may be due to the NSSO or a subsistence fund in the capacity of employer, and § 3 and § 3/1, as amended by that Act, set the debtor criteria (declarations up to the penultimate quarter, EUR 2,500, PC 124 provisions, EUR 70 for loyalty and bad-weather stamps). Which provisions still rely on this decree's § 3 list was not established.","LR5 improvement 2026-12-12: reframed as a residual decree list. Article 26, §§ 1, 2 and 2/1 are repealed by W 2018-12-21/49, art. 47 (in force 1 April 2019; Justel note (3) in passage p-145561728582102427be2593). For the withholding and joint-liability scheme, art. 30bis, § 3, of the Act of 27 June 1969 (passage p-2e81f493b150b2b7a3791242, recorded in lk-779d3696-bfdc-4084-9c84-e2ecd192aafc) defines own social debts as sums that may be due to RSZ or to a Fonds voor bestaanszekerheid (Act of 7 January 1958) in the capacity of employer, so debts to the construction subsistence fund count there although this list omits them. Do not use this list to decide whether a (sub)contractor has own social debts.","LR5 improvement 2026-12-12: article 29bis of the Act of 27 June 1969, cited in the list, is repealed by L 2015-07-20/13, art. 5, in force 1 September 2015 (French consolidated Act, passage p-5a18c123b674269dd345d29d); that reference is spent."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de socialezekerheidsbijdragen;\n- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene\nbeginselen van de sociale zekerheid voor werknemers;\n- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de eventuele gerechtelijke kosten."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96

- inputSha256: `c21e54830346fb0e0e1531346dbee0f27586db78e063c0f9f454d0e839cc65fe`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-c0ab5d935506245fdacfa969 (context), royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (cited), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e05b5ba62f63ddd734aa2c24 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96","kind":"obligation","title":"Royal decree 11 February 2014 art. 1: presence-registration database security, traceability and evidential value","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-3f238f838f8bc4529a23abea","quote":"worden de woorden \"de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden\" vervangen door de woorden \"passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e9","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>"}],"actor":{"text":"The presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Must meet the security standards set by the Data Protection Authority (until 31 December 2026) or, from 1 January 2027, appropriate technical and organisational measures in accordance with art. 32 GDPR; secure stored information and allow tracing of registered data; it has evidential value for data registered with the on-site registration device and means or another automatic registration method.","evidenceIds":["e1","e2","e3","e5"]},"timing":[{"text":"Reference to the Data Protection Authority inserted by the royal decree of 22 November 2022, in force 29 December 2022.","evidenceIds":["e4"]},{"text":"From 1 January 2027 the words on the Data Protection Authority's security standards are replaced by appropriate technical and organisational measures under art. 32 of Regulation (EU) 2016/679 (royal decree of 16 September 2026, arts. 1 and 8). Traceability and evidential value are not amended.","evidenceIds":["e5","e6","e7"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Obligation addresses the official database, not a company's own system; Flie's internal times have no evidential value under this article. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 128 replaces, in art. 31septies, first paragraph, the prior authorisation of the sectoral committee with a prior deliberation of the social security and health chamber of the information security committee. The Act says nothing on the database's security standards, traceability or evidential value, so it neither confirms nor changes the claims. Claims unchanged.","Opus review 2026-12-10: the actor said \"(operated by RSZ)\", which art. 1 does not state (the report to the King calls RSZ the processor and the Welfare Act, art. 31ter, § 2, names FOD WASO as controller); the parenthesis was removed and quote e1 now also carries the duty to secure the stored information."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36a64107-8337-4258-b03c-b88e9eb77551

- inputSha256: `bbeb300e40fba8d43cc0ab47f830a2678ea94c5a1956bc30b3e64331e30d3b24`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-a53c00ce5168b386219d146c (context), workinginbelgium-check-in-and-out-at-work/p-b2dd237a13f00425e4e4ca50 (cited), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (cited), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), nar-advice-2465-attendance-registration/p-4285dc389eb540e669b39235 (context), rsz-checkinatwork-rest-user-guide-1-4/p-04504bc7505f89f235039925 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-e43bae0c241df0173962e51e (cited), rsz-checkinatwork-rest-user-guide-1-4/p-ac55d5ce24a101d7f4eff046 (context), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36a64107-8337-4258-b03c-b88e9eb77551","kind":"obligation","title":"Royal decree 11 February 2014 art. 7, 1° to 3°: identifiers in each presence registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"bedoelde voorafgaande melding voor gedetacheerde werknemers."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"Art. 124. In artikel 31ter"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"geeft de volgende gegevens weer :"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e22","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton."},{"id":"e23","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e25","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"at work, waar je de nodige gegevens invult en de"},{"id":"e26","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"aanmelden met Itsme of de MyGov app."},{"id":"e27","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"via eIDAS of e-mail TOTP."},{"id":"e28","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Activeer de geolocatie op de smartphone."},{"id":"e29","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-b2dd237a13f00425e4e4ca50","quote":"Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden."},{"id":"e30","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen"},{"id":"e31","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-d037e9c12335499c2a8986ae","quote":"De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als"},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De werker, geïdentificeerd aan de hand van zijn INSZ;"},{"id":"e33","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;"},{"id":"e34","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De datum en het tijdstip van registratie;"},{"id":"e35","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De referte naar de aangifte in Catena waaraan de registratie gekoppeld is."},{"id":"e36","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e37","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"ssin Ja"},{"id":"e38","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"van de werkgever (Belgische werkgever)"},{"id":"e39","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"werkgever (buitenlandse werkgever)"},{"id":"e40","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e43bae0c241df0173962e51e","quote":"Ja de klant/opdrachtgever en de aangever"},{"id":"e41","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e42","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e43","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027"},{"id":"e44","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e45","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>"}],"actor":{"text":"Person or party making a presence registration.","evidenceIds":["e1"]},"action":{"text":"Communicate the national register number (or Crossroads Bank BIS number), the enterprise number of the company for which the work is done (or the self-employed person's own or helped enterprise), and the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet and Working in Belgium page, INSTRUCTION, not law): a person registering in the Check in and out at work service itself (directly, or through a QR code or web link from the employer) signs in with itsme or the MyGov app, or, for non-Belgians, eIDAS or e-mail TOTP, fills in the necessary data and must activate geolocation on the smartphone; a person without a Belgian national register or BIS number gets a number created when first signing in with eIDAS. The National Labour Council (advice 2.465, preparatory, not law) stresses geolocation for safety and control and asks for solutions to its practical problems.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance, INSTRUCTION, not law): every IN and OUT message sent through the webservice carries the same fields: the worker's INSZ (11 digits), the type (IN or OUT), the date and time the IN or OUT took place, the employer for whom it is registered (Belgian enterprise number or, for a foreign employer, its VAT number), the workplace (coordinates or address) and the Catena declaration reference of the contract between the client/principal and the declarant. Compared with art. 7: 1° corresponds to the INSZ, 2° to the employer field; the decree's 3° (identification number of the declaration of works) appears as the Catena declaration reference, which the guide does not equate with the declaration-of-works number.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"For foreign employees or self-employed persons subject to Limosa prior notification, the identifier may be replaced by the L1 receipt number.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Points 1° to 3° are not amended by the royal decree of 16 September 2026, whose only change to art. 7 is the repeal of the last sentence of 4° from 1 January 2027; the identifiers therefore stay the same before and after that date as far as this decree is concerned.","evidenceIds":["e7","e8","e9","e10"]},{"text":"From 1 January 2027 the Welfare Act itself (art. 31ter, § 2, first paragraph, as amended by Programme Act art. 124) lists the data the registration system or other method shows: 1° identification of the person; 2° site address or geographic description; 3° capacity; 4° employer identification for an employee; 5° for a self-employed person or helper, the enterprise number of his own or the helped enterprise; 6° the time of registration of each arrival on and each departure from the site; 7° the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007. The decree's art. 7, 1° to 3° keys (national register or BIS number or L1, enterprise number, declaration-of-works number) match the Act's 5° and 7° and the identification in 1°; the Act adds a time for each departure.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law): the Programme Act of 30 May 2026, arts. 124 to 131, requires IN and OUT presence registration for works in immovable property (except cleaning) and delivery of ready-mixed concrete; Check in and out at work is RSZ's online service for these registrations, and more information is to follow on its portal page.","evidenceIds":["e22","e23","e24"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked.","Programme Act of 30 May 2026 art. 124 read in programme-act-2026 (amending wording); 1° to 4° and the resulting 5° to 7° of art. 31ter, § 2 read in the archived consolidated welfare-act-1996, which already shows the 2027 wording. Art. 31ter, § 2 lists what the system shows, while the decree's art. 7 lists what is communicated at registration; how a departure is communicated (same keys, separate message) is not stated in either text. RSZ guidance now archived (rsz-ciao-leaflet-construction, workinginbelgium-check-in-and-out-at-work) says the person registers arrival and departure personally, signs in with a recognised digital key and must activate geolocation, but it does not list the data fields of an IN or OUT message or say whether the decree's keys are repeated for a departure; geolocation appears in guidance only, not in art. 7 or art. 31ter, § 2 as read. How a departure is sent through an employer's system is now described by RSZ's REST user guide 1.4 (guidance, not law): the same keys are sent with type OUT. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Restricted official identifiers; see ADR 0019 in the project. Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Opus review 2026-12-10: the condition said the National Labour Council stresses geolocation for safety and control, but quote e30 only carried the practical problems; the Council's own sentence on the importance of geolocation was added. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4, guidance, not law) lists the fields of an IN or OUT message; a condition compares them with art. 7, 1° to 3°. Still open: the guide has no field for the Limosa L1 receipt number of the decree's exception (it identifies foreign workers by an INSZ or BIS number and checks Limosa afterwards), no separate field for a self-employed person's own enterprise number, and it does not say that its Catena reference is the declaration-of-works number of 3°. The archived OpenAPI 1.4.1 (no indexed passages, read for context) marks the Catena reference as not required on creation, the guide as required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e42","e43","e44","e45"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3, Art. 8, Art. 124, Art. 129, Art. 7, Art. 31ter."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38d3de0b-d1fb-4004-ac00-42b3322d7405

- inputSha256: `41fa78c844fd2aeed59e067cf116b5b7c7da8d8bcaa83f5e08d80f550c21485f`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (context), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (cited), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-50448e0cddc6d6b5e135d684 (context), rsz-checkinatwork-rest-user-guide-1-4/p-68ff7c556e98df0f784ab6a0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-08256e122ca28d6ea4e0212b (cited), rsz-checkinatwork-employer-management-guide/p-c4d9f8f7caa2883fb6a3ebde (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d3de0b-d1fb-4004-ac00-42b3322d7405","kind":"definition","title":"Royal decree 11 February 2014 art. 8: information derived from the registration keys","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens."},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"givenName : string : de voornaam"},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"familyName : string : de familienaam"},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"name : string : benaming van de werkgever"},{"id":"e15","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e17","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Information derived from the art. 7 keys covers the person's name, first names, nationality and birth date; the workplace location (postal address, geographic description or geolocated coordinates); the capacity in which the person works (employee, self-employed, employer, principal's representative, the management in charge of the design and the management in charge of supervising the execution (each, if a natural person, or its representative), project coordinator, execution coordinator); employer or co-contractor identification; and the registration time.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"RSZ guidance (REST user guide 1.4 and CIaO Management guide, not law): a registration read back carries the worker's first name and family name and the employer's name, which the sender does not supply, and the workplace address obtained by converting the GPS coordinates or entered manually; this matches the decree's derived information.","evidenceIds":["e12","e13","e14","e15"]}],"timing":[{"text":"Until 31 December 2026: for immediate and anticipatory registration, the time at which the sent data are recorded in the database (RSZ timestamp on receipt); for anticipatory registration the same applies when the data are changed or cancelled under art. 10.","evidenceIds":["e5","e7"]},{"text":"From 1 January 2027 point 6° is replaced: the registration time is the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt; the distinction between immediate and anticipatory registration and the reference to changes or cancellations under art. 10 disappear (royal decree of 16 September 2026, arts. 4 and 8). Points 1° to 5° are not amended.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124 changes the data listed in art. 31ter, § 2, first paragraph, of the Act: 5° the enterprise number of a self-employed person or helper, 6° the time of registration of each arrival on and each departure from the site, and 7° the identification number of the declaration of works. Art. 8 of the decree as amended from 1 January 2027 mentions neither the departure time nor the declaration number; for a reviewer this is a gap between the Act and the decree, not a contradiction of the claims, which describe the decree. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and CIaO Management guide (guidance) show the derived name and address data in read-back; a condition was added. The limitation on amendments between 19 December 2022 and 16 September 2026 stays: the bill, committee report 024 and Council of State advice 79.084/16 do not list amendments to the 2014 decree.","Improvement 2026-12-10 (reviewer findings): the start date of 1 January 2027 is that of the royal decree of 16 September 2026, art. 8 (legislation). RSZ and FOD WASO guidance gives 1 April 2027 for the new construction regime; that conflict is recorded in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and in the open-question register and is not settled here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e16","e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ea5cea5f-95d7-4333-8c60-11acd4743d89

- inputSha256: `192625280faae51d9730ca3423271fb47c3f9e9ca390647c676fc80abd6eb1af`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-14a03fda7d9a74a4cb1b8277 (context), social-penal-code-2010/p-c63ce8e5dfff20fd10536aa3 (cited), social-penal-code-2010/p-1dfb05b9d6901aeac6ccbb7a (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea5cea5f-95d7-4333-8c60-11acd4743d89","kind":"prohibition","title":"Social Penal Code, article 138: work beyond eight hours a day or 40 hours a week (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c63ce8e5dfff20fd10536aa3","quote":"(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for having a worker or young worker work more than eight hours a day or 40 hours a week, or beyond a shorter maximum set by law or by a collective agreement made binding by royal decree.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Also covered: exceeding the limits that apply where the law allows the eight-hour day or 40-hour week to be exceeded, and not granting the compensatory rest the law provides.","evidenceIds":["e4","e5"]}],"timing":[{"text":"One amendment by the Act of 1 April 2022 is in force from 7 May 2022 (which words it changed was not mapped).","evidenceIds":["e7"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-c63ce8e5dfff20fd10536aa3).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The applicable PC 124 limits and exceptions are in the Labour Act and sector agreements, not here. Flie relevance: Flie time records may warn an office user when recorded time exceeds limits the company configured; Flie must not block a worker on this basis.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 138."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962

- inputSha256: `4185a67cf58ccc04aefd3aa06fdcf3b3ca2621d7a58dbe3273c58b00bd3f1137`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-05128d434c4b56545bff9048 (context), chamber-55-3697-016/p-7d91a0aaa46810d50b33aed0 (cited), chamber-55-3697-016/p-9fea8fbb79ea1ef2422f98c7 (cited), chamber-55-3697-016/p-70b51cb0a05059211c7bbc4d (cited), chamber-55-3697-016/p-ee222d321a21945b8e8a4988 (cited), chamber-55-3697-016/p-b7f68764a6cb12630203d8d9 (context), social-security-principles-act-1981/p-9d2485f5ca3b0b705ec05ed7 (context), social-security-principles-act-1981/p-11bd264b6be8df23a357693f (cited), social-security-principles-act-1981/p-be836d663a4f0f15d405a434 (cited), social-security-principles-act-1981/p-314ac3c57ec1927ffae9b5a3 (context), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), social-security-principles-act-1981/p-42d67396e8f055f754387a38 (cited), social-security-principles-act-1981/p-257daa01d24597abbcc89922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962","kind":"financial","title":"Bill: wider trigger and higher rates for the employer activation contribution","actor":{"text":"Employer to which the Act of 5 December 1968 on collective agreements and joint committees applies (and autonomous public companies under the Act of 21 March 1991), for its workers who, with the same employer during a full quarter, provide no performance or less than one third of the weekly working time of full-time workers of the same category (art. 38, § 3septdecies, first paragraph, Act of 29 June 1981, as amended by the bill).","evidenceIds":["e1","e2","e9","e11"]},"action":{"text":"Bill text (adopted as art. 92 of the Programme Act of 22 December 2023) amends art. 38, § 3septdecies: it widens the activation contribution to workers dispensed for more than two thirds of their performance (trigger: less than one third of full-time working time), raises the percentages from 20, 15 and 10 pct. to 50, 45 and 40 pct., replaces in the fifth paragraph the condition of a training of at least 15 days by the worker's obligation to follow, during the first four quarters, a 60-hour outplacement worth one twelfth of the prior calendar year's annual remuneration (minimum EUR 1,800, maximum EUR 5,500), on which the 40 pct. rate reduction now depends, and repeals the ninth, tenth and eleventh paragraphs. In the consolidated text the employer owes a special activation contribution of 50 pct. (dispensed before age 60), 45 pct. (after 60 and before 62) or 40 pct. (after 62) of the gross quarterly wage, with a minimum of EUR 300 or EUR 225.60.","evidenceIds":["e2","e3","e4","e5","e6","e7","e9","e14","e15","e17","e18","e19","e20","e24"]},"conditions":[{"text":"Worker provides no performance, or less than one third of the weekly working time of full-time workers of the same category in the company, during a full quarter with the same employer.","evidenceIds":["e1","e2","e11"]},{"text":"The applicable percentage depends on the worker's age at the moment the employer dispenses him from more than 2/3 of his performance.","evidenceIds":["e3","e14"]},{"text":"The employer must prove to the Directorate-General of Supervision of Social Laws (FPS Employment) that the worker actually followed the outplacement or the training referred to in the preceding paragraphs.","evidenceIds":["e23"]}],"exceptions":[{"text":"Not owed for statutory full suspensions of the performance of the employment contract, nor for dispensation from performance during the notice period under art. 37 of the Act of 3 July 1978.","evidenceIds":["e10"]},{"text":"Not owed for workers who entered a mechanism of full dispensation from performance before 28 September 2017, nor for workers who enter it under a fixed-term collective agreement concluded and deposited before 28 September 2017 (or, for public companies, an arrangement concluded in the joint committee before that date).","evidenceIds":["e12","e13"]},{"text":"Rate reduction, not an exemption: if during the dispensation the worker had the obligation to follow, during the first four quarters, the 60-hour outplacement meeting the quality criteria of art. 11/4 of the Act of 5 September 2001, the contribution percentage is reduced by 40 pct. during those four quarters.","evidenceIds":["e5","e19","e20"]},{"text":"Exemption: the employer is exempted from the contribution if, during the first four quarters of dispensation, the worker actually and compulsorily followed a training organised by the employer costing at least 20 pct. of the gross annual wage to which he was entitled before the dispensation.","evidenceIds":["e21"]}],"timing":[{"text":"Chapter enters into force on 1 January 2024.","evidenceIds":["e8"]},{"text":"The outplacement-based reduction applies during the four quarters concerned; the training exemption looks at the first four quarters of dispensation.","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Rates 50, 45 and 40 pct. replacing 20, 15 and 10 pct.","evidenceIds":["e3","e4"]},{"text":"Consolidated base and bands: 50 pct. of the gross quarterly wage (minimum EUR 300) when dispensed before 55, between 55 and 58 or between 58 and 60; 45 pct. (minimum EUR 225.60) between 60 and 62; 40 pct. (minimum EUR 225.60) after 62.","evidenceIds":["e15","e25","e16","e17","e18"]},{"text":"Outplacement of 60 hours valued at one twelfth of annual remuneration, minimum EUR 1,800, maximum EUR 5,500.","evidenceIds":["e5","e6","e7","e19"]},{"text":"Reduction of the contribution percentage by 40 pct.","evidenceIds":["e20"]},{"text":"Training cost of at least 20 pct. of the gross annual wage.","evidenceIds":["e21"]},{"text":"Surcharge: the activation contributions are increased by 25 pct. when the employer owes one for at least 10 pct. of its workers.","evidenceIds":["e22"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023): preparatory work, not law; article numbers differ from the adopted act. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 92 (p-d97c3d6c20d33364dec067cd) amends art. 38, § 3septdecies, with the bill's wording (one-third trigger, 50/45/40 pct., 60-hour outplacement, EUR 1,800 to 5,500), and art. 93 (p-d8f1763bcb9bd823c77b0ab5) sets entry into force on 1 January 2024. Current force not certified.","Base text: the consolidated Justel text of the Act of 29 June 1981 is archived as social-security-principles-act-1981; art. 38, § 3septdecies, is read at p-11bd264b6be8df23a357693f and p-be836d663a4f0f15d405a434, with footnote 57 (W 2023-12-22/06, art. 92, in force 1 January 2024), footnote 54 (W 2022-12-26/01, art. 170, in force 9 January 2023, the 25 pct. surcharge) and footnote 40 (W 2017-12-25/01, art. 66, in force 1 January 2018, insertion of the paragraph) in p-42d67396e8f055f754387a38 and p-9ff1001e8a92d80c756ea288. The text does not say which band applies at exactly age 55, 58, 60 or 62 ('na de leeftijd van' versus 'vooraleer de leeftijd ... te hebben bereikt'); that boundary stays unknown. Current force not certified.","Marginal to Flie: a payroll/social-security contribution for workers dispensed from work, not an attendance or site duty.","Correction (Fable review 2026-12-08): the claim says the bill replaces the training condition with a 60-hour outplacement; the cited text replaces it in the fifth paragraph only, and in the eighth paragraph replaces 'de voornoemde opleiding' by 'de outplacementbegeleiding of de opleiding bedoeld in de vorige leden', so training is still referred to as an alternative and is not shown to be removed (`chamber-55-3697-016` `p-9fea8fbb79ea1ef2422f98c7`). The bill also amends only the words of the fourth paragraph's percentages; the consolidated base text (see the LR5 improvement line below) shows they are percentages of the gross quarterly wage by age band.","LR5 improvement 2026-12-11: the earlier limitation said the base text of art. 38, § 3septdecies, was not archived, and the exceptions entry left the effect of the outplacement or training condition unknown. Both reviews of package lp-c91254dc91aaa260640dd71b found the base text archived; the actor, action, conditions, exceptions, timing and quantities now state, from social-security-principles-act-1981 (p-11bd264b6be8df23a357693f, p-be836d663a4f0f15d405a434), the employers concerned, the base (gross quarterly wage), the age bands and minimums, the suspension, notice and pre-28 September 2017 exclusions, that the 60-hour outplacement only reduces the percentage by 40 pct. for four quarters (it does not exempt), the training exemption (cost at least 20 pct. of gross annual wage), the employer's proof duty and the 25 pct. surcharge, and the bill's repeal of paragraphs 9 to 11 (chamber-55-3697-016 p-70b51cb0a05059211c7bbc4d).","LR5 improvement 2026-12-11 (modality): the action no longer says the bill imposes an obligation to follow an outplacement; in the base text the worker's 'verplichting ... een outplacementbegeleiding te volgen' is the condition of the 40 pct. rate reduction (p-be836d663a4f0f15d405a434). Whether and when an employer must offer outplacement under other law is outside this proposition."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"du même employeur, durant un trimestre complet, ne"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"que des prestations équivalentes à un tiers de la durée"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"remplacés par les mots “pour plus de 2/3 de ses pres-"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-7d91a0aaa46810d50b33aed0","quote":"“50 p.c.” , les mots “15 p.c.” sont remplacés par les"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"professionnel de 60 heures correspondant à la valeur"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"d’un douzième de la rémunération annuelle de l’année"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-9fea8fbb79ea1ef2422f98c7","quote":"valeur minimale de 1.800 euros et une valeur maximale"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-ee222d321a21945b8e8a4988","quote":"Le présent chapitre entre en vigueur le 1er janvier 2024."},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"De werkgevers waarop de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"met uitzondering van de wettelijke volledige schorsingen van de uitvoering van de arbeidsovereenkomst, en in het geval van vrijstelling van prestaties tijdens de periode van opzegging als bedoeld in artikel 37 van de wet van 3 juli 1978"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-11bd264b6be8df23a357693f","quote":"bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De bijdrage is niet verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties gestapt zijn voor 28 september 2017."},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"Deze is evenmin verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties stappen in toepassing van een collectieve arbeidsovereenkomst van bepaalde duur afgesloten en neergelegd"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"Het percentage van de toepasselijke bijdrage wordt bepaald in functie van de leeftijd van de werknemer op het ogenblik waarop zijn werkgever hem [57 voor meer dan 2/3 van zijn prestaties]57 vrijstelt"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"vooraleer de leeftijd van 55 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 58 jaar en vooraleer de leeftijd van 60 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 60 jaar en vooraleer de leeftijd van 62 jaar te hebben bereikt, bedraagt de bijdrage [57 45 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro;"},{"id":"e18","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 62 jaar, bedraagt de bijdrage [57 40 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro."},{"id":"e19","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur"},{"id":"e20","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"het bijdragepercentage verminderd met 40 pct. gedurende de betreffende vier kwartalen."},{"id":"e21","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De werkgever wordt vrijgesteld van de bijdrage bedoeld in het eerste en vierde lid, indien de werknemer gedurende de eerste vier kwartalen van vrijstelling van prestaties daadwerkelijk een opleiding georganiseerd door zijn werkgever, verplicht heeft gevolgd, waarvan de kostprijs tenminste 20 pct. bedraagt van het brutojaarloon waarop hij voor de vrijstelling van prestaties recht had."},{"id":"e22","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"worden verhoogd met 25 pct wanneer de werkgever, conform deze paragraaf, een bijzondere activeringsbijdrage voor minstens 10 pct van zijn werknemers verschuldigd is."},{"id":"e23","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"De werkgever moet het bewijs leveren aan de Algemene Directie van het Toezicht op de Sociale Wetten"},{"id":"e24","sourceId":"chamber-55-3697-016","passageId":"p-70b51cb0a05059211c7bbc4d","quote":"het negende, tiende en elfde lid worden opgeheven."},{"id":"e25","sourceId":"social-security-principles-act-1981","passageId":"p-be836d663a4f0f15d405a434","quote":"na de leeftijd van 55 jaar en vooraleer de leeftijd van 58 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57."},{"id":"e26","sourceId":"social-security-principles-act-1981","passageId":"p-42d67396e8f055f754387a38","quote":"<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e26"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a93c4693-b249-4546-8700-a35d53b47d5e

- inputSha256: `136108797397191f4b794290705393de31b81c160ca8bf7e1b94de03954c1ab7`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (cited), presence-registration-act-2013-12-08/p-542d885a357180b4099052f8 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a93c4693-b249-4546-8700-a35d53b47d5e","kind":"reference","title":"Welfare Act art. 31septies, third paragraph: the King sets, after the Data Protection Authority's advice and by decree deliberated in the Council of Ministers, the conditions under which the presence-registration database can be consulted by each person in scope for own work, the client for its site, the public administration for a public contract, the execution and execution-control management and the safety coordinator during the works","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"1,eerste lid : voor zijn eigen prestaties;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de opdrachtgever : voor zijn bouwplaats;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"het openbaar bestuur : bij een overheidsopdracht;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e11","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996"},{"id":"e12","sourceId":"presence-registration-act-2013-12-08","passageId":"p-7d8f1e7afa149161d40947d5","quote":"De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e14","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e15","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014"}],"actor":{"text":"The King, by decree deliberated in the Council of Ministers, after the advice of the Data Protection Authority.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the conditions and detailed rules under which the data in the presence-registration database can be consulted by the listed persons, each for a stated purpose.","evidenceIds":["e2"]},"conditions":[{"text":"1°: each person of art. 31bis, § 1, first paragraph (employers, workers, self-employed contractors and the other listed persons), for his or her own work.","evidenceIds":["e3"]},{"text":"2°: the client, for its site; 3°: the public administration, for a public contract.","evidenceIds":["e4","e5"]},{"text":"4° to 6°: the execution management, the execution-control management and the safety and health coordinator during the works, for their tasks on the site.","evidenceIds":["e6","e7","e8"]},{"text":"The King used this power in chapter 5 (art. 17) of the royal decree of 11 February 2014 (see lk-cea26ca9-4014-4808-8dcc-7624a5cd845b).","evidenceIds":["e11"]}],"timing":[{"text":"Inserted by the Act of 8 December 2013, in force 1 April 2014, which already required the advice of the Commission for the Protection of Privacy; the Act of 26 December 2022, in force 25 February 2023, replaced that by the advice of the Data Protection Authority under art. 36(4) GDPR (Justel annotations).","evidenceIds":["e9","e10","e12"]}],"limitations":["Archived Justel consolidated text of the Welfare Act of 4 August 1996 (updated to 1 June 2026). The first paragraph (inspectors' and social security institutions' access, replaced wording in force 1 January 2027) is covered by lk-d952d541-6347-4755-81a0-72dac444becd; the second paragraph (sharing with foreign inspection services) by the bill-text proposition lk-20919dea-8500-4819-9a2e-71005602170c. Neither is repeated here.","The accented letters and section signs in the archived HTML are damaged; the 1° quote starts after 'art. 31bis, §' for that reason. The text of the DPA-advice amendment cites the GDPR and the Act of 30 July 2018; whether the 2014 decree was re-adopted after advice under that amendment was not checked.","The paragraph grants a power to the King and creates no consultation right by itself; the actual access route for each category depends on the implementing decree (art. 17 of the royal decree of 11 February 2014, which as archived names no route for the client) and on RSZ's access rules. Whether a client's access exists in practice is not settled by any archived law text (see lk-d952d541 for RSZ's 2026 notice, guidance only).","For Flie: a company's own consultation of official presence registrations is limited to the purpose stated for its category (own work for a contractor or employer; its site for a client); Flie should not offer cross-company views of official data (product inference, no block).","Second-reader check 2026-12-09: the timing said the advice requirement was added in 2022; the article as inserted by the Act of 8 December 2013 (archived Gazette text, art. 12) already required the advice of the Commission for the Protection of Privacy, and the 2022 Act only replaced the advising body. Timing corrected and quote e12 added.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31septies, Art. 16, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (cited by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531, lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531, lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531, lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (context by lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### programme-act-2022-12-26 p-62be14c5f6fd6727c6ce4bb3 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 40. De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan.
Onderafdeling 2. - Wijzigingen van het Sociaal Strafwetboek
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### programme-act-2022-12-26 p-3763d4943f490eacf25d3347 (cited by lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 41. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/3 ingevoegd, luidende:
"Art. 137/3. Aanwezigheidsregistratie op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd
Met een sanctie van niveau 3 wordt bestraft:
1� de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 24, op artikel 34, op artikel 35, op artikel 36 en op artikel 37, tweede, derde en vierde lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten;
2� de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 37, eerste lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten.
Voor de inbreuken, bedoeld in het eerste lid, wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen.".
```

### programme-act-2022-12-26 p-a6f1cf9efffaf50b8edbdd93 (cited by lk-db569018-5d31-4d40-a247-49a71adc4ff6, lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 42. In dezelfde afdeling 5 wordt een artikel 137/4 ingevoegd, luidende:
"Art. 137/4. Aanwezigheidsregistratieplicht van de werknemers en van andere natuurlijke personen op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd.
Met een sanctie van niveau 1 wordt bestraft:
1� de werknemer, bedoeld in artikel 23, 1� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, eerste lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes niet registreert op het ogenblik ze beginnen en eindigen;
2� de werkgever, de aannemer, de onderaannemer, bedoeld in artikel 23, 2� en 3� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, tweede lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en zijn aankomst op en vertrek van de arbeidsplaats niet registreert op het ogenblik dat ze aankomt en de arbeidsplaats.".
Afdeling 6. - Wijzigingen van de programmawet van 22 december 1989
```

### programme-act-2022-12-26 p-d806d6b42985933bebc89ba2 (cited by lk-db569018-5d31-4d40-a247-49a71adc4ff6, lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 43. Artikel 157 van de programmawet van 22 december 1989, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt aangevuld met een tweede lid, luidend als volgt:
"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het eerste lid, zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 24, � 2, van voormelde wet en dat het afschrift van de arbeidsovereenkomst van de deeltijdse werknemer of het uittreksel van deze arbeidsovereenkomst, bedoeld in het eerste lid, bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd.".
```

### programme-act-2022-12-26 p-70d7191bfc0011badab1e12c (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 44. Artikel 159 van dezelfde wet, vervangen bij de wet van 5 maart 2017 en laatstelijk gewijzigd bij de wet van 7 oktober 2022 wordt aangevuld met een vierde lid, luidend als volgt:
"Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in 24, � 2, van dezelfde wet.".
```

### programme-act-2022-12-26 p-6d311cecdd0f71971e2263d6 (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 45. Artikel 164 van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt aangevuld met een tweede lid, luidend als volgt:
"Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24, � 2, van voormelde wet.".
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-1989-12-22 p-1386ec570b0bed86431693ee (context by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 163. Wat de werknemers betreft die noch in de lokalen van de onderneming noch op een vaste werf zijn tewerkgesteld, bepaalt de Koning, in afwijking op de artikelen 160 tot 162, de bijzondere controlemaatregelen.
```

### programme-act-1989-12-22 p-fb0d4c05eddcce966b496d2d (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 164.[1 Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :
a) dat het systeem van tijdsopvolging voor elke betrokken werknemer de volgende gegevens bevat :
1° de identiteit van de werknemer;
2° per dag het begin en einde van zijn prestaties en zijn rustpauzes; deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze;
3° de periode waarop de opgetekende gegevens betrekking hebben;
b) dat het systeem van tijdsopvolging de opgetekende gegevens bijhoudt gedurende de betrokken periode en kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166;
c) dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168;
d) dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om, conform de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, haar bevoegdheden uit te oefenen met betrekking tot het systeem van tijdsopvolging en de opgetekende gegevens.]1
[2 Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24, § 2, van voormelde wet.]2
----------
(1)<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-12-26/01, art. 45, 031; Inwerkingtreding : 01-01-2024>
```

### programme-act-1989-12-22 p-f16afc7718a07d68bc23f3b5 (context by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 165. In afwijking van artikel 160, moet de werkgever die deeltijdse werknemers tewerkstelt en die over een geschikt register beschikt waarin het juiste uur waarop de werknemer het werk aanvangt en eindigt, alsmede het begin en het einde van de rustpauzen zijn vermeld, het in artikel 160 bedoelde document niet bijhouden.
De in dit register ingeschreven gegevens moeten vermeld zijn op het tijdstip zelf van de aanvang en het einde van de arbeidsdag en van de rustpauzen.
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-1a5e583ca1e33c8240bfec05 (context by lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47, lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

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
Dossiernummer : 2022122601
Naar boven
Naar boven
```

### programme-act-2022-12-26 p-d8b8a222afec5e26b0043760 (cited by lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47, lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Titel
2022043127
26 DECEMBER 2022. - Programmawet (I)(NOTA : Raadpleging van vroegere versies vanaf 30-12-2022 en tekstbijwerking tot 01-04-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 december 2022
Nummer: 2022043127
bladzijde: 102925
Dossiernummer: 2022-12-26/01
Inwerkingtreding :
30 december 2022
1 januari 2023
9 januari 2023
1 januari 2024
Erratum :Publicatie van 14 februari 2023, nummer 2023200858, bladzijde 22568 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 2017010076 2022030813 2022033750 2016022509 2005022392 1997003241 2003003367 2001012802 2005021175 2013203870 2022042675 1981001048 2006022888 1967101056 1969062710 2015205102 2021030071 2022032523 1965041214 2006021363 2010A09589 1967072702 1993021370 2004021170 1964070807
8 gearchiveerde versies
4 uitvoeringbesluiten
```

### programme-act-2022-12-26 p-ca209c82208d6c4c58feabfc (context by lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47, lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### programme-act-2022-12-26 p-2751d491bbf7b924a6bd4afb (context by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 52. Artikel 49 treedt in werking op de datum die de Koning bepaalt.
De artikelen 50 en 51 treden in werking op 1 januari 2023.
HOOFDSTUK 3. - Onrechtmatig betaalde uitkeringen in geval van tijdelijke werkloosheid
```

### programme-act-2022-12-26 p-d259e16e615a1422b00fd75e (cited by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 53. Indien de werkgever zich steunt op artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om zijn werknemer geen arbeid te verschaffen terwijl er, al naar gelang het geval, geen sprake is van overmacht, technische stoornis, slecht weer of gebrek aan werk wegens economische oorzaken, is de werkgever ertoe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke er geen sprake is van een schorsing van de uitvoering van de arbeidsovereenkomst op grond van een van voormelde artikelen.
De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon.
```

### programme-act-2022-12-26 p-4f0bd50622b2b476eb55b328 (cited by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 54. De Rijksdienst voor Arbeidsvoorziening kan de aan de werknemer onrechtmatig betaalde brutosommen terugvorderen bij zijn werkgever indien de werkgever zijn werknemer in tijdelijke werkloosheid heeft geplaatst terwijl er geen sprake was van tijdelijke werkloosheid in de zin van artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### programme-act-2022-12-26 p-9c3ebe1c323398280066b5aa (cited by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 55. De werknemer blijft gerechtigd op het loon op basis van artikel 53 dat de werkgever nog verschuldigd is voor de periode van 1 juli 2022 tot en met 31 december 2022 op basis van artikel 2 van de wet van 30 juli 2022 houdende diverse bepalingen inzake tijdelijke werkloosheid.
De onrechtmatig betaalde uitkeringen betreffende de periode van 1 juli 2022 tot en met 31 december 2022 die door de Rijksdienst voor Arbeidsvoorziening nog niet werden teruggevorderd op basis van artikel 3 van de wet van 30 juli 2022 houdende diverse bepalingen inzake tijdelijke werkloosheid, kunnen door de Rijksdienst voor Arbeidsvoorziening worden teruggevorderd op basis van artikel 54.
```

### programme-act-2022-12-26 p-e4eeb2ebe7d9cf77f0f8af24 (cited by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 56. Dit hoofdstuk treedt in werking op 1 januari 2023.
HOOFDSTUK 4. - Afschaffen van de terugbetaling van de inschakelingsvergoedingen
```

### programme-act-2022-12-26 p-226b9d07eee125c074146204 (context by lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37)

```text
Art. 57. Artikel 38 van de wet van 23 december 2005 betreffende het generatiepact, gewijzigd bij de wetten van 20 juli 2006, 26 december 2013 en 23 april 2015, wordt opgeheven.
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### programme-act-2026 p-9d8091907b19bcb1f392e609 (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 132. In boek 1, titel 6, hoofdstuk 2, van het Sociaal Strafwetboek, wordt een artikel 107/1/1 ingevoegd, luidende:
"Art. 107/1/1. Verlies van het voordeel van bijdrageverminderingen
Voor de opzettelijk gepleegde inbreuken bedoeld in artikel 181 en 181/1 alsook voor de inbreuken bedoeld in de artikelen 232, 234 en 235, die opzettelijk werden begaan door de werkgever, zijn aangestelde of zijn lasthebber, kan de rechter beslissen om de werkgever bijkomend het voordeel te ontnemen van de toepassing van artikel 38, § 1, tweede en vierde lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en van de bijdrageverminderingen bedoeld in afdeling 2 en in onderafdeling 4, 6, 9 en 16 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 voor de werknemers waarvoor en de kwartalen waarin voor deze werknemers de inbreuk werd vastgesteld.
In voorkomend geval wordt de Rijksdienst voor Sociale Zekerheid gelast om namens het openbaar ministerie het ontnomen voordeel te innen bij de veroordeelde werkgever overeenkomstig de bepalingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van de uitvoeringsbesluiten ervan.".
```

### royal-decree-2007-12-27 p-6f651bd6c8bdf5b4baa2fc55 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 2. [3 ...]3
[2 § 2/1. [3 ...]3]2
```

### royal-decree-2007-12-27 p-145561728582102427be2593 (cited by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- de socialezekerheidsbijdragen;
- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;
- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene
beginselen van de sociale zekerheid voor werknemers;
- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de eventuele gerechtelijke kosten.
----------
(1)<KB 2010-01-22/02, art. 4, 002; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-07-17/22, art. 6, 005; Inwerkingtreding : 01-09-2013>
(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>
HOOFDSTUK IV. - Vermindering van de boete.
Afdeling 1. - Belastingen.
```

### royal-decree-2007-12-27 p-efce68638d8b2517ee5cf7e4 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek opgelegde storting niet is verricht, wordt de in
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2014-02-11 p-c0ab5d935506245fdacfa969 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Tekst
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (cited by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e05b5ba62f63ddd734aa2c24 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Tekst
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (cited by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-a53c00ce5168b386219d146c (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Voor buitenlandse werknemers en zelfstandigen
Om toegang te krijgen tot de beveiligde onlinedienst Check in and out at work, moeten buitenlandse werknemers en zelfstandigen beschikken over erkende digitale sleutels zoals itsme, eIDAS of met een veiligheidscode per e-mail of in een mobiele app (TOTP).
```

### workinginbelgium-check-in-and-out-at-work p-b2dd237a13f00425e4e4ca50 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Erkende digitale sleutels om u aan te melden bij Check in and out at work
Meld u aan bij Check in and out at work met een van de volgende digitale sleutels:
MyGov.be: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de helpcentrum-pagina van de MyGov.be website.
itsme: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de itsme-pagina van het CSAM-Helpcentrum
eIDAS: deze digitale sleutel kunt u gebruiken als u geen Belgische identiteitskaart hebt, maar wel een ander erkend Europees elektronisch identificatiemiddel. Om te weten of uw elektronisch identificatiemiddel in aanmerking komt, kiest u bij het aanmelden ‘Aanmelden met een elektronisch identificatiemiddel erkend op Europees niveau’. U krijgt dan een overzicht van de landen die een actief elektronisch identificatiemiddel hebben.
Wanneer u zich voor het eerst aanmeldt met eIDAS, hebt u uw Europees elektronisch identificatiemiddel, uw e-mailadres en uw telefoonnummer nodig. Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden. Meer informatie vindt u op de eIDAS-pagina van het CSAM-Helpcentrum.
E-mail TOTP: ondersteunt uw land de digitale sleutels itsme of eIDAS niet, of hebt u geen Belgisch nationaal identificatienummer (BIS-nummer)? Dan moet u een afspraak maken voor een videogesprek met Sigedis, de partner van de instellingen voor sociale zekerheid op het vlak van persoonsidentificatie. Die afspraak maakt u op de belgianID-website. Via controle van een aantal documenten gaat Sigedis na of u al een BIS-nummer hebt. Hebt u er geen, dan maakt Sigedis een nummer voor u aan. Via het videogesprek helpt Sigedis u om een digitale sleutel te krijgen.
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### nar-advice-2465-attendance-registration p-4285dc389eb540e669b39235 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Artikel 132/1 van het Sociaal Strafwetboek voorziet echter al sinds 2016 in een ad-
ministratieve boete (sanctie van niveau 1) voor elke persoon die op een bouwplaats
aanwezig is en niet voldoet aan de verplichting om zijn aanwezigheid te registreren.
In strijd met dit beginsel en zoals bevestigd door de beleidscel, wordt artikel 132/1 in
de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale
inspectie nog steeds aan de werkgever gericht in plaats van aan de werknemer.
Gezien de verscherping van de verplichte aanwezigheidsregistratie is het van cruci-
aal belang dat het in geval van een inbreuk de werknemer is die verantwoordelijk
wordt gehouden voor de verplichting om zijn aanwezigheid te registreren. Alleen hij
weet op het moment zelf wanneer hij de bouwplaats betreedt en verlaat.
De verantwoordelijkheid van de werknemer moet dus opnieuw worden gedefinieerd
in de wet van 4 augustus 1996, want volgens het ter advies voorgelegde voorontwerp
van wet, zou de registratieplicht enkel worden aangevuld met de woorden "bij elke
aankomst op en elk vertrek van de bouwplaats". Die wijziging volstaat niet om een
verandering in de praktijk van de sociale inspectiediensten te bewerkstelligen. Om te
garanderen dat de overdracht van verantwoordelijkheid daadwerkelijk wordt toege-
past, zijn de leden die de werkgeversorganisaties vertegenwoordigen, van mening
dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van
4 augustus 1996 onvermijdelijk is. Met het nieuwe registratiesysteem zal de wetgever
eenieders verantwoordelijkheden duidelijk moeten definiëren:
```

### rsz-checkinatwork-rest-user-guide-1-4 p-04504bc7505f89f235039925 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Standaardverloop .................................................................................................................................................. 9
Creatie ............................................................................................................................................................... 9
Raadpleging ..................................................................................................................................................... 11
Verwerkingstermijnen ..................................................................................................................................... 11
De opmerkingen .................................................................................................................................................. 12
Technische documentatie ........................................................................................................................................ 15
RegisterInBulk ...................................................................................................................................................... 15
Beschrijving ..................................................................................................................................................... 15
Aanvraag.......................................................................................................................................................... 15
Antwoord ........................................................................................................................................................ 17
Voorbeeld ........................................................................................................................................................ 18
Read by id ............................................................................................................................................................ 21
Beschrijving ..................................................................................................................................................... 21
Aanvraag.......................................................................................................................................................... 21
Antwoord ........................................................................................................................................................ 21
Voorbeeld ........................................................................................................................................................ 24
Search .................................................................................................................................................................. 25
Beschrijving ..................................................................................................................................................... 25
Aanvraag.......................................................................................................................................................... 25
Andere parameters ......................................................................................................................................... 27
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-27f47c25ea1f28fe65969d35 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
type Ja een pauze, of aankomst op de werkplaats
"OUT"]
• OUT: einde van een prestatie of begin
van een pauze, of vertrek van de
werkplaats
De werkgever voor wie de aanwezigheid is
geregistreerd. Dit object mag slechts één van deze 2
eigenschappen bevatten:
• enterpriseNumber: string
employer Object Ja <^[0|1]\d{9}$>: het ondernemingsnummer
van de werkgever (Belgische werkgever)
• foreignVatNumber: string <maximale
lengte van 255>: het btw-nummer van de
werkgever (buitenlandse werkgever)
De werkplek waar de aanwezigheid is geregistreerd.
Dit object mag slechts een van deze 2
eigenschappen bevatten:
• coordinates: object: de coördinaten van
de werkplek waar de werker zijn
aanwezigheid registreert (in WGS84-
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e43bae0c241df0173962e51e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
formaat)
o longitude: number: de
lengtegraad van de
placeOfWork Object Ja
coördinaten (X)
o latitude: number: de
breedtegraad van de
coördinaten (Y)
• address : object: het adres van de
werkplaats. Gebruik geen afkorting.
o postcode : string : postcode
o municipaltyName : string :
gemeente
o streetName : string : straatnaam
o houseNumber : string :
huisnummer
o boxNumber : string : busnummer
contractualRelationshipRefere string <^[A-HJ- De referte aangifte (Catena) van het contract tussen
Ja de klant/opdrachtgever en de aangever
nce NP-Z0-9]{13}$>
```

### rsz-checkinatwork-rest-user-guide-1-4 p-ac55d5ce24a101d7f4eff046 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 16
Antwoord
Voor elke aanwezigheid die in de aanvraag is verzonden, is er een bijbehorend object in het antwoord:
{
"items": [
{...},
{...}
]
}
Elk object komt overeen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
• Als er een fout is opgetreden, is deze
eigenschap leeg.
createdPresenceRegistration Object Nee • Als de aanwezigheidsregistratie succesvol
is opgeslagen, bevat deze eigenschap de
geregistreerde aanwezigheid (met het
unieke ID)
• Als er een fout is opgetreden, heeft dit
object 2 eigenschappen:
o presenceRegistrationSubmitted: beschrijft
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-10ac2734eda6b523211c7270 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
overschreden
CIAO_33 Geen Limosa voor INSZ-BIS
CIAO_35 Dienst geocoding niet beschikbaar
CIAO_36 GPS-coördinaten niet correct
CIAO_37 Adres niet verifieerbaar wegens ontbrekende
informatie
CIAO_38 Adres kan niet bepaald worden op basis van het
ingegeven adres
Batchverwerking
Een batchverwerkingssysteem wordt dagelijks uitgevoerd en herberekent de opmerkingen voor
aanwezigheidsregistraties met de validiteit FAILED. Elke dag zal de batch alle opmerkingen opnieuw
berekenen op de volgende datums:
Als D de datum is waarop de batch wordt uitgevoerd:
• D - 1 (opmerkingen van de vorige dag)
• D - 7 (opmerkingen aangemaakt 1 week geleden)
• D - 30 (opmerkingen aangemaakt 1 maand geleden)
• D - 90 (opmerkingen aangemaakt 3 maanden geleden)
Versie 1.4 13
Om onnodige belasting van de dienst te vermijden wordt aanbevolen de registraties enkel te raadplegen op
momenten waarop een herberekening van de opmerkingen kan plaatsvinden.
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### rsz-checkinatwork-rest-user-guide-1-4 p-50448e0cddc6d6b5e135d684 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
200 De aanwezigheid is succesvol geregistreerd.
• Het id dat in de aanvraag is vermeld, komt niet overeen met een aanwezigheid.
OF
404
• De aanwezigheid bestaat, maar is niet gekoppeld aan de werkgever (of zijn keten van
onderaannemers) die is gelinkt aan de token van de aanvraag.
In geval van een code 200 bevat het antwoord dus een object zoals:
Naam van de
Type waarde Beschrijving
eigenschap
Unieke technische ID van de aanwezigheidsregistratie (te gebruiken
id number
in het endpoint van de raadpleging)
string <date-
registrationDate De datum waarop de IN of OUT heeft plaatsgevonden
time>
string
ssin Het INSZ van de werker die de IN of OUT heeft gedaan
<^\d{11}$>
Versie 1.4 21
```

### rsz-checkinatwork-rest-user-guide-1-4 p-68ff7c556e98df0f784ab6a0 (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Het betreft de werker. Dit object bevat de volgende twee
eigenschappen:
worker Object
• givenName : string : de voornaam
• familyName : string : de familienaam
Type aanwezigheid:
string ["IN",
type • IN
"OUT"]
• OUT
De werkgever waarvoor de aanwezigheidsregistratie is
geregistreerd. Dit object mag slechts één van deze 2 eigenschappen
bevatten:
• enterpriseNumber : string <^[0|1]\d{9}$>: het
employer Object
ondernemingsnummer van de werkgever (Belgische
werkgever)
• foreignVatNumber : string <maximale lengte 255>: het BTW-
nummer van de werkgever (buitenlandse werkgever)
• name : string : benaming van de werkgever
```

### rsz-checkinatwork-rest-user-guide-1-4 p-49fb52ccdb1b96151cf17087 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
De locatie waar de aanwezigheid is vastgelegd. Dit object mag
slechts één van deze 2 eigenschappen bevatten:
• coordinates: object: de coördinaten van de locatie waar de
werker zijn aanwezigheid registreert (in het WGS84-
formaat)
o longitude: number: de lengtegraad van de coördinaten (X)
placeOfWork Object o latitude: number: de breedtegraad van de coördinaten (Y)
• address : objet :het adres van de werkplaats. Gebruik geen
afkorting.
o postcode : string : postcode
o municipaltyName : string : gemeente
o streetName : string : straatnaam
o houseNumber : string : huisnummer
o boxNumber : string : busnummer
contractualRelatio string <^[A-HJ- De referte aangifte (Catena) van het contract tussen de
nshipReference NP-Z0-9]{13}$> klant/opdrachtgever en de aangever
activitySector string Activiteitssector in de Catena aangifte
Versie 1.4 22
activity string Beschrijft het type activiteit dat door de werker is uitgevoerd
(deprecated)
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### rsz-checkinatwork-employer-management-guide p-08256e122ca28d6ea4e0212b (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
5
Consultatie
• Aan de linkerkant vindt de gebruiker een lijst met zoekvelden waarbij de datum van vandaag
vooraf is ingevuld in de vakken ’Datum van’ en ‘tot’.
• Aan de rechterkant vindt hij het ‘Overzicht van de prestaties’ die aan de zoekcriteria
voldoen.
De gebruiker ziet enkel de registraties waartoe hij toegang heeft, namelijk:
• de registraties van de werknemers van zijn onderneming en registraties van zijn
onderaannemers in de aangifte van werken,
• de registraties van werknemers die zich voor deze aangifte van werken geregistreerd
hebben zelfs als hun werkgever er geen deel van uitmaakt.
6
Tabel met de prestaties
De tabel bevat volgende kolommen die kunnen gefilterd/gesorteerd worden:
• Datum: datum van de registratie
• Nr. AVW: aangifte van werken-nummer
• Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-
coördinaten of handmatig is ingevoerd
• Werknemer: INSZ-nummer gevolgd door de voornaam en naam
• Onderneming: ondernemingsnummer gevolgd door de benaming van de onderneming als
```

### rsz-checkinatwork-employer-management-guide p-c4d9f8f7caa2883fb6a3ebde (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
deze kon worden opgehaald
• IN: uur van de IN-registratie
• OUT: uur van de OUT-registratie
• Status/Geldigheid: de status/de geldigheid van de registratie, met volgende mogelijkheden:
o Gecreëerd/geregistreerd: voor de behandeling van de registratie,
o Te verifiëren: als er een opmerking aanwezig is bij de registratie,
o Gevalideerd: als er geen opmerkingen zijn bij de registratie,
o Geannuleerd: als alle gerelateerde registraties werden geannuleerd,
o Aangepast: als de registratie aangepast werd door de RSZ.
Een lijn bevat de gegevens van de IN- en OUT-registratie.
De gebruiker kan de details van de lijn weergeven door op te klikken.
Om alle opengeplooide kaarten tegelijk te sluiten, volstaat het om op te klikken linksboven de
tabel.
7
Men ziet een kaart per type registratie. Een kaart bevat de volgende informatie:
• Type registratie: IN of OUT
• Datum en uur van de registratie: het tijdstip waarop de registratie werd gedaan
• : icoon dat toelaat een wijziging van een registratie aan te vragen bij de RSZ. Wanneer de
gebruiker op de enveloppe klikt, komt hij terecht op het formulier Check In and Out at Work.
De informatie over de medewerker en de registratie worden automatisch ingevuld in het
```

### social-penal-code-2010 p-14a03fda7d9a74a4cb1b8277 (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 137/5. [1 Het gebruik van het geregistreerde kassasysteem
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die het
geregistreerde kassasysteem zoals bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van
Pagina 77 van 130 Copyright Belgisch S taatsblad 10-09-2026
de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, niet
of niet correct heeft gebruikt, terwijl de fiscale bepalingen dit vereisen.
Wanneer de inbreuk [3 opzettelijk]3 is gepleegd, wordt ze met een sanctie [2 van niveau 4]2 bestraft.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 89, 063; Inwerkingtreding : 08-01-2024>
(2)<W 2024-05-15/19, art. 64, 068; Inwerkingtreding : 01-07-2024>
(3)<W 2026-03-16/16, art. 37, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 2. - De inbreuken met betrekking tot de arbeidstijd
Afdeling 1. - Arbeids- en de rusttijden
```

### social-penal-code-2010 p-c63ce8e5dfff20fd10536aa3 (cited by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 138.De dag- en weekgrens van de arbeidstijd
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de arbeidswet van 16 maart 1971 [1 ...]1 :
1° een werknemer of een jeugdige werknemer meer dan acht uur per dag of meer dan 40 uur per week werk
heeft doen of laten verrichten of die de kortere maximumduur bepaald door de wet of door een bij koninklijk
besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst heeft doen of laten overschrijden;
2° wanneer hij zich bevindt in een hypothese waarin de wet de overschrijding van de dagelijkse duur van acht
uren of de wekelijkse duur van veertig uren toestaat, werk heeft doen of laten verrichten boven de maximale
dagelijkse of wekelijkse duur toegestaan door de afwijkende bepaling;
3° nalaat de werknemer of de jeugdige werknemer de inhaalrust toe te kennen waarin de wet voorziet bij
overschrijding van de maximaal toegestane arbeidsduur.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2022-04-01/08, art. 5, 052; Inwerkingtreding : 07-05-2022>
```

### social-penal-code-2010 p-1dfb05b9d6901aeac6ccbb7a (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 139.
<Opgeheven bij W 2022-04-01/08, art. 6, 052; Inwerkingtreding : 07-05-2022>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-ea5cea5f-95d7-4333-8c60-11acd4743d89)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### chamber-55-3697-016 p-05128d434c4b56545bff9048 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 91 Art. 91
Le présent chapitre entre en vigueur le 1er janvier Dit hoofdstuk treedt in werking op 1 januari 2024 en
2024 et s’applique aux réductions du temps de travail geldt voor de arbeidsduurverminderingen ingevoerd
introduites à partir du 1er novembre 2023. vanaf 1 november 2023.
CHAPITRE 3 HOOFDSTUK 3
Cotisation d’activation Activeringsbijdrage
```

### chamber-55-3697-016 p-7d91a0aaa46810d50b33aed0 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 92 Art. 92
À l’article 38, § 3septdecies, de la loi du 29 juin 1981 In artikel 38, § 3septdecies, van de wet van 29 juni
établissant les principes généraux de la sécurité sociale 1981 houdende de algemene beginselen van de sociale
des travailleurs salariés, inséré par la loi du 25 décembre zekerheid voor werknemers, ingevoegd bij de wet van
2017, et modifié en dernier lieu par la loi du 26 décembre 25 december 2017, en laatst gewijzigd bij de wet van
2022, les modifications suivantes sont apportées: 26 december 2022, worden de volgende wijzigingen
aangebracht:
a) à l’alinéa 1er, les mots “qui ne fournissent aucune a) in het eerste lid, worden de woorden “geen enkele
prestation durant un trimestre complet auprès du même prestatie leveren tijdens een volledig kwartaal bij dezelfde
employeur” sont remplacés par les mots “qui, auprès werkgever” vervangen door de woorden “bij dezelfde
du même employeur, durant un trimestre complet, ne werkgever tijdens een volledig kwartaal geen enkele
fournissent aucune prestation ou qui fournissent moins prestatie leveren of prestaties leveren die overeenkomen
que des prestations équivalentes à un tiers de la durée met minder dan een derde van de wekelijkse arbeidstijd
hebdomadaire de travail des travailleurs à temps plein van de voltijdse werknemers van dezelfde categorie in
de la même catégorie dans l’entreprise”; het bedrijf”;
b) à l’alinéa 4, les mots “de toute prestation” sont b) in het vierde lid, worden de woorden “van elke
remplacés par les mots “pour plus de 2/3 de ses pres- prestatie” vervangen door de woorden “voor meer dan
tations”, les mots “20 p.c.” sont remplacés par les mots 2/3 van zijn prestaties”, worden de woorden “20 pct.”
“50 p.c.” , les mots “15 p.c.” sont remplacés par les telkens vervangen door de woorden “50 pct.”, worden
mots “45 p.c.” et les mots “10 p.c.” sont remplacés par de woorden “15 pct.” vervangen door de woorden “45
```

### chamber-55-3697-016 p-9fea8fbb79ea1ef2422f98c7 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
les mots “40 p.c.”; pct.” en worden de woorden “10 pct.” vervangen door
de woorden “40 pct.”;
c) à l’alinéa 5, les mots “a eu l’obligation de suivre c) in het vijfde lid, worden de woorden “de verplichting
une formation organisée par son employeur d’au moins had om een opleiding te volgen die georganiseerd wordt
15 jours sur une période de quatre trimestres consécutifs” door zijn werkgever voor tenminste 15 dagen gedurende
sont remplacés par les mots “a eu l’obligation de suivre, een periode van vier opeenvolgende kwartalen” vervan-
pendant les quatre premiers trimestres, un reclassement gen door de woorden “de verplichting had om gedurende
professionnel de 60 heures correspondant à la valeur de vier eerste kwartalen een outplacementbegeleiding
d’un douzième de la rémunération annuelle de l’année te volgen van 60 uur overeenkomend met de waarde
civile qui précède la dispense de prestations, avec une van een twaalfde van de jaarlijkse bezoldiging voor het
valeur minimale de 1.800 euros et une valeur maximale kalenderjaar voorafgaand aan de vrijstelling van presta-
de 5.500 euros, et qui répond aux critères de qualité ties en met een minimumwaarde van 1.800 euro en een
visés à l’article 11/4 de la loi du 5 septembre 2001 visant maximumwaarde van 5.500 euro, en die beantwoordt
à améliorer le taux d’emploi des travailleurs”; aan de kwaliteitscriteria, bepaald in artikel 11/4 van de
wet van 5 september 2001 tot verbetering van de werk-
gelegenheidsgraad van de werknemers”;
d) à l’alinéa 8, les mots “la formation précitée” sont d) in het achtste lid, worden de woorden “de voor-
remplacés par les mots “le reclassement professionnel noemde opleiding” vervangen door de woorden “de
ou la formation visés aux alinéas précédents”; outplacementbegeleiding of de opleiding bedoeld in
de vorige leden”;
```

### chamber-55-3697-016 p-70b51cb0a05059211c7bbc4d (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
66 DOC 55 3697/016
e) les alinéas 9, 10 et 11 sont abrogés. e) het negende, tiende en elfde lid worden opgeheven.
```

### chamber-55-3697-016 p-ee222d321a21945b8e8a4988 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 93 Art. 93
Le présent chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
CHAPITRE 4 HOOFDSTUK 4
Prêt sans intérêt du Fonds Renteloze lening vanwege het Fonds
d’indemnisation des travailleurs licenciés tot vergoeding van de in geval van sluiting
en cas de fermeture d’entreprises van ondernemingen ontslagen werknemers
```

### chamber-55-3697-016 p-b7f68764a6cb12630203d8d9 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 94 Art. 94
Les dispositions suivantes ont pour objectif de garan- De hierna volgende bepalingen hebben als doel om
tir que l’Office national des vacances annuelles peut te garanderen dat de Rijksdienst voor jaarlijkse vakantie
continuer à remplir ses missions. zijn opdrachten kan blijven vervullen.
```

### social-security-principles-act-1981 p-9d2485f5ca3b0b705ec05ed7 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
6° pensioendoelstelling : het basisbedrag vermenigvuldigd met de loopbaanbreuk die rekening houdt met de reeds gepresteerde loopbaan als werknemer en zelfstandige.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de term "loopbaanjaar" definiëren.
C. De pensioeninstellingen delen aan de vzw SIGeDIS de gegevens mee op basis waarvan de inningsgrondslag voor de bijzondere bijdrage kan worden vastgesteld krachtens artikel 5 van het koninklijk besluit van 25 april 2007 tot uitvoering van artikel 306 van de programmawet (I) van 27 december 2006, uiterlijk op 31 augustus van elk bijdragejaar.
Opdat de pensioeninstellingen de hiervoor vermelde gegevens aan de vzw SIGeDIS zouden kunnen meedelen, bezorgen de inrichters aan de pensioeninstellingen, uiterlijk op 28 februari van elk bijdragejaar de lijst met de werknemers die waren aangesloten bij de pensioentoezegging tijdens het jaar dat aan het bijdragejaar voorafgaat, de identificatienummers van de sociale zekerheid (INSZ) van de werknemers, evenals het ondernemingsnummer van de Kruispuntbank van ondernemingen (KBO) van de inrichter.
De referentiebedragen voor de bepaling van het basisbedrag en van het wettelijk pensioen worden voor elk bijdragejaar vastgesteld door de bevoegde pensioendiensten en door hen ten laatste op 31 augustus van elk bijdragejaar meegedeeld aan de vzw SIGeDIS.
De gegevens betreffende het aantal reeds gepresteerde loopbaanjaren en de verworven reserves of de reserves worden voor elk bijdragejaar vastgesteld door de vzw SIGeDIS.
De vzw SIGeDIS deelt, uiterlijk op 31 oktober van elk bijdragejaar, aan de inrichters de nodige gegevens mee voor de berekening en betaling van de bijzondere bijdrage.
De vzw SIGeDIS stelt de gegevens die ze ontvangt ter beschikking van de inningsinstellingen op basis van de instructies die deze haar geven.
D. Deze bijzondere bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, in het bijzonder wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd bij betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
E. Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling.
F. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels van de inning en de invordering van deze bijzondere bijdrage bepalen.
G. De opbrengst van de bijdrage wordt door de inningsinstelling gestort aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]42
[21 § 3quaterdecies. [52 ...]52]21
[10 § 3quindecies.
De werkgever is een bijzondere compenserende bijdrage verschuldigd op de verbrekingsvergoeding van de werknemer, zoals bedoeld in artikel 19, § 2, 2°, a) en d), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders [29 ...]29. Enkel dit deel van de vergoeding wordt bedoeld dat is opgebouwd op basis van de geleverde prestaties vanaf 1 januari 2014.
Deze bijdrage bedraagt 1 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon tussen [51 50.166 euro en 61.436 euro]51.
Ze bedraagt 2 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon tussen [51 61.437 euro en 72.706 euro]51.
Ze bedraagt 3 % op de voormelde verbrekingsvergoeding ten laste van de werkgever voor werknemers met een jaarloon hoger dan [51 72.706 euro]51.
Het jaarloon wordt berekend op basis van de loon- en prestatiegegevens van het laatste kwartaal waarin prestaties werden aangegeven volgens de volgende formule :
Voor voltijdse werknemers :
```

### social-security-principles-act-1981 p-11bd264b6be8df23a357693f (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(A/B)*260
Voor deeltijdse werknemers :
((A/C)*D/5)*260
Waarbij :
A = bedrag van het loon
B = aantal dagen
C = aantal uren
D = aantal uren van de maatpersoon/week.
Voor werknemers voor wie het vakantiegeld wordt uitbetaald door een vakantiekas wordt A vermenigvuldigd met 1,08.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat moet worden verstaan onder loon, dagen en uren, rekening houdend met de codificatie die wordt gebruikt door de instelling bevoegd voor de inning van de socialezekerheidsbijdragen [51 ; Hij kan op dezelfde manier de bedragen van de jaarlonen opgenomen in deze paragraaf aanpassen, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van Sluiting van Ondernemingen ontslagen werknemers (FSO)]51.
Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling. De opbrengst van deze bijdrage is bestemd voor het Fonds voor sluiting van ondernemingen.
Deze bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de termijn inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling, belast met de inning en invordering van de bijdragen.]10
[30 § 3sexdecies.
De werkgever is een bijzondere bijdrage van [58 28 %]58 verschuldigd op het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken en op het flexivakantiegeld als bedoeld in artikel 3,6°, van dezelfde wet.
De bijzondere bijdrage als bedoeld in het eerste lid wordt door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft [58 ...]58 de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid zijn van toepassing.
[58 Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]58
De opbrengst van de bijzondere bijdragen bedoeld in het eerste lid wordt overgemaakt aan de RSZ-Globaal Beheer als bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]30
[40 § 3septdecies.
De werkgevers waarop de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités van toepassing is, en de autonome overheidsbedrijven bedoeld in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven zijn onder de hierna vermelde voorwaarden een bijzondere activeringsbijdrage verschuldigd, die bestemd is voor het Globaal Beheer, voor hun werknemers die [57 bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf]57, met uitzondering van de wettelijke volledige schorsingen van de uitvoering van de arbeidsovereenkomst, en in het geval van vrijstelling van prestaties tijdens de periode van opzegging als bedoeld in artikel 37 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### social-security-principles-act-1981 p-be836d663a4f0f15d405a434 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962; excerpt; retrieve the complete passage with source.passages)

```text
De bijdrage is niet verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties gestapt zijn voor 28 september 2017.
Deze is evenmin verschuldigd voor de werknemers die in een mechanisme van volledige vrijstelling van prestaties stappen in toepassing van een collectieve arbeidsovereenkomst van bepaalde duur afgesloten en neergelegd op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg vóór 28 september 2017, of in het geval van de overheidsbedrijven in toepassing van een regeling afgesloten in het paritair comité in de zin van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven vóór 28 september 2017.
Het percentage van de toepasselijke bijdrage wordt bepaald in functie van de leeftijd van de werknemer op het ogenblik waarop zijn werkgever hem [57 voor meer dan 2/3 van zijn prestaties]57 vrijstelt, en deze wordt als volgt berekend :
- voor de werknemers die van prestaties vrijgesteld zijn vooraleer de leeftijd van 55 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 55 jaar en vooraleer de leeftijd van 58 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57. van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 58 jaar en vooraleer de leeftijd van 60 jaar te hebben bereikt, bedraagt de bijdrage [57 50 pct.]57 van het brutokwartaalloon, met een minimum van 300 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 60 jaar en vooraleer de leeftijd van 62 jaar te hebben bereikt, bedraagt de bijdrage [57 45 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro;
- voor de werknemers die van prestaties vrijgesteld zijn na de leeftijd van 62 jaar, bedraagt de bijdrage [57 40 pct.]57 van het brutokwartaalloon, met een minimum van 225,60 euro.
In afwijking van het voorgaande lid, wordt, indien de werknemer gedurende de periode van vrijstelling van prestaties [57 de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur overeenkomend met de waarde van een twaalfde van de jaarlijkse bezoldiging voor het kalenderjaar voorafgaand aan de vrijstelling van prestaties en met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro, en die beantwoordt aan de kwaliteitscriteria, bepaald in artikel 11/4 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers]57, het bijdragepercentage verminderd met 40 pct. gedurende de betreffende vier kwartalen.
De werkgever wordt vrijgesteld van de bijdrage bedoeld in het eerste en vierde lid, indien de werknemer gedurende de eerste vier kwartalen van vrijstelling van prestaties daadwerkelijk een opleiding georganiseerd door zijn werkgever, verplicht heeft gevolgd, waarvan de kostprijs tenminste 20 pct. bedraagt van het brutojaarloon waarop hij voor de vrijstelling van prestaties recht had.
Alle opleidingen worden in aanmerking genomen zoals bedoeld in de artikelen 9, a) en b), en 17 van de wet van 5 maart 2017 betreffende werkbaar en wendbaar werk, evenals de initiële beroepsopleiding.
De werkgever moet het bewijs leveren aan de Algemene Directie van het Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg dat de betreffende werknemer [57 de outplacementbegeleiding of de opleiding bedoeld in de vorige leden]57 daadwerkelijk heeft gevolgd. Een maal per jaar stelt deze dienst de Rijksdienst voor Sociale Zekerheid hiervan in kennis overeenkomstig de modaliteiten te bepalen door de betrokken administraties.
[57 ...]57
[54 De bijzondere activeringsbijdragen bedoeld in deze paragraaf, worden verhoogd met 25 pct wanneer de werkgever, conform deze paragraaf, een bijzondere activeringsbijdrage voor minstens 10 pct van zijn werknemers verschuldigd is.]54
De bepalingen van de algemene regeling van de sociale zekerheid der werknemers als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en in de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]40
[41 § 3octdecies.
Op het bedrag van de mobiliteitsvergoeding, toegekend overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, is de werkgever een solidariteitsbijdrage verschuldigd.
Het bedrag van deze bijdrage is gelijk aan het bedrag van de solidariteitsbijdrage verschuldigd voor het voertuig, met toepassing van § 3quater,[44 dat de werknemer ter beschikking heeft of waarop de werknemer volgens het bedrijfswagenbeleid bij de werkgever aanspraak kan maken, voor de maand onmiddellijk voorafgaand aan de maand waarin de mobiliteitsvergoeding wordt toegekend]44, en dit voor de volledige duur dat de mobiliteitsvergoeding wordt toegekend met toepassing van de wet van 30 maart 2018 betreffende de invoering va
[... 578 characters after]
```

### social-security-principles-act-1981 p-314ac3c57ec1927ffae9b5a3 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
[43 § 3novodecies.
Op het saldo van het mobiliteitsbudget dat, overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, ter beschikking wordt gesteld van de werknemer en wordt uitbetaald in geld, is de werknemer een bijzondere bijdrage verschuldigd van 38,07 pct.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]43
[46 § 3vicies.[56 ...]56]46
[53 § 3vicies semel. A. Vanaf 1 januari 2023 wordt een responsabiliseringsbijdrage ingesteld wanneer uitzendkrachten te vaak worden aangeworven via opeenvolgende contracten voor uitzendarbeid van zeer korte duur.
Deze responsabiliseringsbijdrage is niet van toepassing op uitzendkrachten die een rustpensioen of overlevingspensioen genieten, op een flexi-job en op gelegenheidswerknemers bij een gebruiker die behoort tot het paritaire comité voor de landbouw (PC 144), voor het tuinbouwbedrijf (PC 145) en voor het hotelbedrijf (PC 302).
B. Voor de toepassing van de huidige bepaling wordt verstaan onder:
1° de wet van 24 juli 1987: de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° opeenvolgende contracten voor uitzendarbeid van zeer korte duur: de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen;
3° gebruiker: de persoon bij wie een uitzendkracht in de zin van artikel 7, eerste lid, 3°, van de wet van 24 juli 1987 ter beschikking wordt gesteld in het kader van een contract voor uitzendarbeid zoals bedoeld in artikel 7, eerste lid, 2°, van de wet van 24 juli 1987;
4° uitzendbureau: het uitzendbureau bedoeld in artikel 7, eerste lid, 1°, van de wet van 24 juli 1987.
C. De responsabiliseringsbijdrage wordt per periode van zes maanden berekend op basis van de frequentie van de opeenvolgende contracten voor uitzendarbeid van zeer korte duur tussen dezelfde uitzendkracht en hetzelfde uitzendbureau voor tewerkstelling bij dezelfde gebruiker. Het bedrag van de responsabiliseringsbijdrage wordt als volgt vastgesteld:
- 10 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 40 maar kleiner dan of gelijk aan 59 opeenvolgende dagcontracten voor uitzendarbeid;
- 15 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 60 maar kleiner dan of gelijk aan 79 opeenvolgende dagcontracten voor uitzendarbeid;
- 30 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 80 maar kleiner dan of gelijk aan 99 opeenvolgende dagcontracten voor uitzendarbeid;
- 40 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 100 opeenvolgende dagcontracten voor uitzendarbeid.
D. De berekeningsperioden lopen van 1 januari tot en met 30 juni van het kalenderjaar, en van 1 juli tot en met 31 december van hetzelfde kalenderjaar.
E. De Rijksdienst voor Sociale Zekerheid stelt het bedrag van de responsabiliseringsbijdrage vast en int deze bij de gebruikers.
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-42d67396e8f055f754387a38 (cited by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
(54)<W 2022-12-26/01, art. 170, 145; Inwerkingtreding : 09-01-2023>
(55)<W 2023-05-24/01, art. 2, 147; Inwerkingtreding : 01-05-2023>
(56)<W 2023-11-05/04, art. 1, 148; Inwerkingtreding : 03-12-2023>
(57)<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>
(58)<W 2023-12-22/06, art. 181, 149; Inwerkingtreding : 01-01-2024>
(59)<W 2024-05-15/19, art. 142, 151; Inwerkingtreding : 01-04-2025>
(60)<W 2025-07-18/06, art. 81, 152; Inwerkingtreding : 01-07-2025>
(61)<W 2025-12-18/06, art. 146, 153; Inwerkingtreding : 01-07-2025>
(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>
(63)<W 2026-05-30/01, art. 109, 154; Inwerkingtreding : 01-07-2026>
```

### social-security-principles-act-1981 p-257daa01d24597abbcc89922 (context by lk-e54ebac6-a6f8-4ad6-8e2c-db85c0f01962)

```text
Art. 38bis. (Opgeheven) <W 1992-06-26/30, art. 14, 023; Inwerkingtreding : 01-07-1992>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-542d885a357180b4099052f8 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 13. In dezelfde afdeling 4 wordt een artikel 31octies ingevoegd luidende :
"Art. 31octies. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-a93c4693-b249-4546-8700-a35d53b47d5e)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

