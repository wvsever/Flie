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
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-0983d77f-6ce9-482c-9faf-28788e2d2239

- inputSha256: `3770945aed66d583e6a895765c35126af3b5b152aa3d167addcda88dfda6ac58`
- dependencyDigests: `{"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6": "a102bc07f72c2b3418a9898443a204fb6a1fcea3b348544e3d432d51c64e882b", "lk-bcaf6025-1641-4d12-b51f-371bb2d70d05": "d3168d83ced1c31f14879f99e75ad16ed74d2edf63136fe5d862bc40561f5964"}`
- passages: wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (cited), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (cited), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context), wellbeing-at-work-code-2017/p-d615debec3475752ed0d3d80 (context), wellbeing-at-work-code-2017/p-fa52c603c05858f286806d95 (cited), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (context), fps-asbestos-faq/p-90de5414319118468b365f02 (cited), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0983d77f-6ce9-482c-9faf-28788e2d2239","kind":"reference","title":"Asbestos FAQ (guidance, not law), read with Codex arts. VI.3-4, VI.3-11 and VI.3-36: an asbestos-cement roof that is not visibly damaged need not, in the FPS's reading, be removed at once, but the binding duties apply: the employer lists it in the asbestos inventory, which is updated yearly (art. VI.3-4, § 1), and includes it in the management programme with a visual inspection at least once a year and planned measures where the material is in bad condition or may be disturbed (art. VI.3-11); the FAQ adds that workers must know asbestos is present and that some handling causes exposure","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Deze inventaris wordt jaarlijks geactualiseerd"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa52c603c05858f286806d95","quote":"waarbij de werknemers tijdens hun werk worden blootgesteld aan asbest krijgen deze werknemers en het Comit"},{"id":"e7","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"Dergelijk dak moet niet onmiddellijk verwijderd worden."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak."},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-90de5414319118468b365f02","quote":"De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer with an asbestos-cement roof (corrugated sheets or slates) on a building of its undertaking.","evidenceIds":["e1","e3","e7"]},"action":{"text":"Binding: includes the roof in the asbestos inventory of all parts of its buildings, updated yearly (art. VI.3-4, § 1), and, where the inventory shows asbestos, keeps a management programme with a regular assessment at least once a year by visual inspection and the measures, with a work schedule, for material in bad condition or where it may be disturbed or damaged (art. VI.3-11). FAQ (guidance): such a roof need not be removed immediately; it must be in the inventory and inspected visually every year.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"]},"conditions":[{"text":"FAQ (guidance): the workers must know that asbestos is present and that certain handling can cause exposure and requires prevention measures. The binding information duty of art. VI.3-36 applies before any activity in which workers are exposed to asbestos; a general duty to inform workers of the roof's presence is the FAQ's statement.","evidenceIds":["e9","e6"]}],"limitations":["Split in LR5 from lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46; Codex passages p-a46095c2e8cf0a7d7c82e7fc (art. VI.3-4), p-c900bfec86466fd81b3f7f47 (art. VI.3-11) and p-fa52c603c05858f286806d95 (art. VI.3-36); FAQ passage p-90de5414319118468b365f02.","The binding inventory and management-programme duties are stated in lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6 (art. VI.3-4, § 1) and lk-bcaf6025-1641-4d12-b51f-371bb2d70d05 (art. VI.3-11); this record only applies them to an undamaged asbestos-cement roof as the FAQ does. The exclusions of art. VI.3-4, § 1, second paragraph (hard-to-reach parts that cannot cause exposure in normal circumstances) and the other inventory update triggers are in that record.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","Negative scenario: the FAQ does not say an undamaged roof may stay indefinitely; removal keeps priority in the management programme (art. VI.3-11, § 2).","For Flie: a yearly visual-inspection reminder for the company's own buildings could sit next to the inventory document; Flie must show dates as the company's own record.","LR5 improvement 2026-12-16: new record from the split of lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46 (initial reviews run-lr5-opus-w15-9e77-a f1 and f3, run-lr5-opus-w15-9e77-b f2): the inventory, yearly update and yearly visual inspection now rest on Codex arts. VI.3-4 and VI.3-11; worker awareness is labelled as the FAQ's statement.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46","evidenceIds":["e7","e8","e9"],"note":"Atomic successor: the FAQ on undamaged asbestos-cement roofs, read with Codex arts. VI.3-4 and VI.3-11."},{"type":"DEPENDS_ON","target":"lk-55be9bef-cc36-4f25-8808-ba7b6b51d4f6","evidenceIds":["e1","e2"],"note":"The binding inventory duty of art. VI.3-4, § 1 is stated in that record."},{"type":"DEPENDS_ON","target":"lk-bcaf6025-1641-4d12-b51f-371bb2d70d05","evidenceIds":["e3","e4","e5"],"note":"The binding management programme of art. VI.3-11 is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-09","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-4, Art. VI.3-11, Art. VI.3-36. An earlier wording may have applied before this date. The changes of 22 December 2025 added other information sources, an update after encapsulation and the priority for removal in Art. VI.3-11, § 2; they did not change the quoted parts. The date concerns only the Codex articles. The FAQ is guidance, on a page last updated on 30 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5771bf44-8cef-4bd4-875d-51a313fb84d6

- inputSha256: `364d50fddfb3cb4a9dba6fbc986e2d42cc247039f783c15692c07fa6f726a764`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-200dcbfc6d5ca47685b49dcc (context), flemish-vlarema-2012/p-0c2d94aa895453ad34893682 (cited), flemish-vlarema-2012/p-1f374521b2c31a84e8e6b6ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5771bf44-8cef-4bd4-875d-51a313fb84d6","kind":"obligation","title":"VLAREMA art. 6.1.1.4/1, second paragraph (version from 1 April 2019): for soil materials applied outside the Flemish Region, collectors, waste dealers or brokers and waste producers must be able to show that the soil materials were transferred to an installation authorised under the law applicable there to accept them","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0c2d94aa895453ad34893682","versionId":"1356496","versionStart":"2019-04-01","quote":"Voor de bodemmaterialen die buiten het Vlaamse Gewest worden toegepast, moeten inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten kunnen aantonen dat de bodemmaterialen zijn overgebracht naar een inrichting die volgens de wetgeving die daar geldt, gemachtigd is om die bodemmaterialen te aanvaarden."}],"actor":{"text":"Collectors, waste dealers or brokers, and waste producers of the soil materials.","evidenceIds":["e1"]},"action":{"text":"Be able to show that the soil materials were transferred to an installation that is authorised under the legislation applicable there to accept them.","evidenceIds":["e1"]},"conditions":[{"text":"The soil materials are applied outside the Flemish Region; the paragraph does not limit this to contaminated soil materials.","evidenceIds":["e1"]}],"limitations":["Split from lk-c1c2a189-2ba2-41ec-b54e-be9d8d61ac17 (LR5 improvement 2026-12-16); sibling successor lk-6750c5e7-67f3-4877-926c-9c577c941ef6 (contaminated soil to a permitted processor).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 6.1.1.4/1 is shown in Codex version 1356496 'vanaf 2019-04-01' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 amends art. 6.1.1.4 but not art. 6.1.1.4/1. Official Gazette text not checked.","The paragraph names no addressee of the proof; to whom it must be shown is not stated and is not inferred here. Whether the paragraph is read within the volume-balance check of the first paragraph is not stated in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c1c2a189-2ba2-41ec-b54e-be9d8d61ac17","evidenceIds":["e1"],"note":"Successor for art. 6.1.1.4/1 al. 2 of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1.4/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-57e7a309-2e42-4a49-a5c7-c999839c8d09

- inputSha256: `1d34710bec15ba0e669f5d152dc4ee545d1dfa6991c0185f543ed65c0ddab2a0`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-38bab989024fd1bf158785ea (context), flemish-vlarema-2012/p-0ef908ddeedf1dfae5ab60ee (cited), flemish-vlarema-2012/p-f2c604880d50caedc44bab7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57e7a309-2e42-4a49-a5c7-c999839c8d09","kind":"obligation","title":"VLAREMA art. 2.4.2.6, first and second paragraphs (version from 29 March 2025): during transport and storage of raw materials, the holder of the raw materials shows proof of the raw material declaration (grondstofverklaring) to the supervisor on request, unless the declaration derogates from this duty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0ef908ddeedf1dfae5ab60ee","versionId":"1499141","versionStart":"2025-03-29","quote":"Tijdens het transport en de opslag van grondstoffen wordt door de houder van de grondstoffen, op verzoek, een bewijs van de grondstofverklaring voorgelegd aan de toezichthouder."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-0ef908ddeedf1dfae5ab60ee","versionId":"1499141","versionStart":"2025-03-29","quote":"In de grondstofverklaring kan afgeweken worden van de verplichting, vermeld in het eerste lid."}],"actor":{"text":"The holder of the raw materials (for example a contractor or carrier transporting or storing a declared secondary raw material).","evidenceIds":["e1"]},"action":{"text":"Shows proof of the raw material declaration to the supervisor (toezichthouder) on request.","evidenceIds":["e1"]},"conditions":[{"text":"During transport and storage of raw materials covered by a raw material declaration.","evidenceIds":["e1"]}],"exceptions":[{"text":"The raw material declaration itself may derogate from this duty.","evidenceIds":["e2"]}],"timing":[{"text":"On request, during transport and storage.","evidenceIds":["e1"]}],"limitations":["Split from lk-59ea2b7f-79ab-493d-b767-30e6d2771e6b (LR5 improvement 2026-12-16), which joined this duty with the written user agreement of the declaration holder (sibling successor lk-052e3860-bb4c-4e09-8704-623372a565d2).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.4.2.6 is shown in Codex version 1499141 'vanaf 2025-03-29' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","The fourth paragraph says raw material declarations are available in OVAM's online counter and register (art. 2.4.3.2) (not quoted here); that is information, not a condition of this duty. Which document (declaration or delivery note under the unit regulation) applies to a given material was not examined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59ea2b7f-79ab-493d-b767-30e6d2771e6b","evidenceIds":["e1","e2"],"note":"Successor for art. 2.4.2.6 al. 1-2 (proof on request, derogable in the declaration) of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-29","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2.4.2.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c47e001-8c1c-4f7d-9e4c-af02c29d9f3a

- inputSha256: `1c139467934df545f75e33063227e1f184d30509b1178c149be32fdb61135022`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c47e001-8c1c-4f7d-9e4c-af02c29d9f3a","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 6°/1 (version from 23 July 2026): business residual waste (bedrijfsrestafval) is the fraction of business waste that is not offered or collected selectively","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"Business residual waste means the fraction of business waste that is not offered or collected selectively.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 6°/1 (bedrijfsrestafval).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 6°/1, of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6750c5e7-67f3-4877-926c-9c577c941ef6

- inputSha256: `9019e41bd7c0e6dff4b956599250f7ee76a868954d1f68c39290e643111d2108`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-200dcbfc6d5ca47685b49dcc (context), flemish-vlarema-2012/p-0c2d94aa895453ad34893682 (cited), flemish-vlarema-2012/p-1f374521b2c31a84e8e6b6ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6750c5e7-67f3-4877-926c-9c577c941ef6","kind":"obligation","title":"VLAREMA art. 6.1.1.4/1, first paragraph (version from 1 April 2019): besides the general conditions of the section, collectors, waste dealers or brokers and waste producers of contaminated soil materials must, in the check of the volume balance of soil materials from earthworks, dredging or clearing works, be able to show the recognised soil management organisations that the contaminated soil materials were taken to a permitted processor","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0c2d94aa895453ad34893682","versionId":"1356496","versionStart":"2019-04-01","quote":"Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten van verontreinigde bodemmaterialen in het kader van de controle op de volumebalans van de bodemmaterialen, afkomstig van grond-, bagger- of ruimingswerken aan de erkende bodembeheerorganisaties kunnen aantonen dat de verontreinigde bodemmaterialen naar een vergunde verwerker zijn afgevoerd."}],"actor":{"text":"Collectors, waste dealers or brokers, and waste producers of contaminated soil materials; the article does not say who the producer is on a given job.","evidenceIds":["e1"]},"action":{"text":"Be able to show the recognised soil management organisations that the contaminated soil materials were taken to a permitted processor (vergunde verwerker).","evidenceIds":["e1"]},"conditions":[{"text":"In the framework of the check of the volume balance of soil materials from earthworks, dredging or clearing works.","evidenceIds":["e1"]},{"text":"Applies in addition to the general conditions of the section.","evidenceIds":["e1"]}],"limitations":["Split from lk-c1c2a189-2ba2-41ec-b54e-be9d8d61ac17 (LR5 improvement 2026-12-16), which joined this paragraph with the second paragraph on soil materials applied outside the Flemish Region (sibling successor lk-5771bf44-8cef-4bd4-875d-51a313fb84d6).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 6.1.1.4/1 is shown in Codex version 1356496 'vanaf 2019-04-01' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 amends art. 6.1.1.4 but not art. 6.1.1.4/1. Official Gazette text not checked.","The volume balance, the soil management report and the role of soil management organisations are governed by VLAREBO (title X) and were not read here.","Flie could keep the transport document and processor references per site as the company's own evidence; it must not tell a soil management organisation that the balance is closed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c1c2a189-2ba2-41ec-b54e-be9d8d61ac17","evidenceIds":["e1"],"note":"Successor for art. 6.1.1.4/1 al. 1 of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1.4/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb

- inputSha256: `50f0468981b5a2d91df10e124765601648f705b7ce7a9a215e5b3ff2218cc320`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-c8d54c48a933c041df3713af (context), flemish-vlarema-2012/p-c5b6bd54ce2227a44c9f78ec (cited), flemish-vlarema-2012/p-205b4fe2d1eedc4aa2055279 (cited), flemish-vlarema-2012/p-2150826d80de8163a044068e (cited), flemish-vlarema-2012/p-01a99287a0613d6ab41c87d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb","kind":"obligation","title":"VLAREMA arts. 5.2.8.11-5.2.8.13 (versions from 1 June 2012): devices and parts containing less than 1 litre of PCBs must be removed at the end of their useful life; discarded electrical and electronic equipment and other devices that may contain PCB parts are processed so that those parts are selectively dismantled and taken to an installation allowed to process PCB waste, parts that may contain PCBs counting as PCB-containing; when street lighting is renewed, the capacitors released that may contain PCBs are treated as PCB-containing capacitors and taken to such an installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-c5b6bd54ce2227a44c9f78ec","versionId":"1191427","versionStart":"2012-06-01","quote":"Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-205b4fe2d1eedc4aa2055279","versionId":"1191428","versionStart":"2012-06-01","quote":"Afgedankte elektrische en elektronische apparatuur en andere toestellen die pcb-houdende onderdelen kunnen bevatten moeten zo verwerkt worden dat de pcb-houdende onderdelen selectief worden gedemonteerd en voor verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken. Onderdelen die mogelijk pcb's bevatten, moeten worden beschouwd als pcb-houdende onderdelen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-2150826d80de8163a044068e","versionId":"1191429","versionStart":"2012-06-01","quote":"Bij de vernieuwing van straatverlichting moeten de vrijgekomen condensatoren die pcb's kunnen bevatten, worden beschouwd als pcb-houdende condensatoren. Dergelijke condensatoren moeten voor de verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken."}],"actor":{"text":"Not named; read as the holder of the devices, the processor of discarded equipment (art. 5.2.8.12) and whoever renews street lighting and releases the capacitors (art. 5.2.8.13).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Remove small PCB devices at end of life, dismantle PCB parts selectively, and send capacitors from street-lighting renewal that may contain PCBs to an installation allowed to process PCB waste.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Parts that may contain PCBs are treated as PCB-containing parts; capacitors from street-lighting renewal that may contain PCBs are treated as PCB-containing capacitors, so no test is assumed in the text.","evidenceIds":["e2","e3"]}],"timing":[{"text":"At the end of the useful life (art. 5.2.8.11); at the renewal of street lighting (art. 5.2.8.13).","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Art. 5.2.8.11 concerns devices and parts with less than 1 litre of PCBs.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.11-5.2.8.13 is shown in a single version (Codex version 1191427, 1191428 and 1191429, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.2.8.13 does not say whether the duty lies with the road or lighting manager or with the contractor doing the renewal; Flie should not assign it. A lighting work order could hold a note that capacitors were set aside and where they went, as the company's own record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.8.11, Art. 5.2.8.12, Art. 5.2.8.13, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88147880-ccd9-447b-82e2-8ff8381faf51

- inputSha256: `a9d6aeafab12deb63dd4a47f73d42e8a56ef8ec81f4b1eb8d79ab2559f1b1add`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-1ccaf0bb6ceba0a3aa4a9fcc (context), flemish-vlarema-2012/p-5c62fef5512df8eed5efd084 (cited), flemish-vlarema-2012/p-2066c36fb08e4da78d182688 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88147880-ccd9-447b-82e2-8ff8381faf51","kind":"obligation","title":"VLAREMA art. 5.5.2.5 (version from 1 January 2026): the collector, dealer or broker of business residual waste, and a processor accepting it directly, weighs every container, states the weight on the customer's invoice, invoices processing costs on that actual weight and always shows the Flemish levies separately; bags under 120 litres may be invoiced on an average weight","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken."}],"actor":{"text":"The collector, dealer or broker of business residual waste and the processor that accepts it directly from a producer.","evidenceIds":["e1"]},"action":{"text":"Weighs each container of business residual waste, puts the weight on the producer's invoice and invoices processing costs on the actual weight.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish levies of art. 46 of the Materials Decree are always shown separately on the invoice, also when the collector is not itself liable for them; municipal surcharges are excluded from this rule.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not applicable when the residual waste is collected or offered only in bags of less than 120 litres; the invoice may then use an average bag weight.","evidenceIds":["e4"]}],"timing":[{"text":"Version in force from 1 January 2026 according to the archived consolidation.","evidenceIds":["e1"]}],"quantities":[{"text":"Bag threshold: less than 120 litres.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.5.2.5 is shown in its version 'vanaf 2026-01-01'. Whether a later version exists was not verified.","For Flie: an office cost overview per site could read the weight and levy lines from the collector's invoices entered by the office; Flie does not check invoices against the law.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.5.2.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-904aa3bb-23d3-442e-96ee-9a3fe4066016

- inputSha256: `6ba92f8fe1655f06b4cba65972a23784a002aa501b7c332ff40ff5b1b9656ae7`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-6b440d07304bad0abd01c46d (context), flemish-vlarema-2012/p-faf06847c0103cc268b69249 (cited), flemish-vlarema-2012/p-e0f7c0e664c29f10f9305d17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-904aa3bb-23d3-442e-96ee-9a3fe4066016","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 11°/1 (version from 23 July 2026): construction and demolition waste (bouw- en sloopafval) is waste produced by building works that comes from the building materials used, excluding their packaging, or waste produced by demolition, renovation and dismantling works after all loose elements that are not part of the construction have been removed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-faf06847c0103cc268b69249","versionId":"1499372","versionStart":"2024-07-01","quote":"Deze verplichtingen zijn ook van toepassing als er verpakkingen en inboedelafval worden waargenomen bij deze visuele controle, aangezien deze afvalstoffen expliciet zijn uitgesloten van de definitie bouw- en sloopafval in artikel 1.2.1 11°/1."}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"Construction and demolition waste means waste produced by building works that comes from the building materials used, excluding their packaging, or waste produced by demolition, renovation and dismantling works after all loose elements that are not part of the construction have been removed.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded: the packaging of the building materials used; for demolition, renovation and dismantling waste, loose elements that are not part of the construction (removed first). Art. 5.2.16.3 § 3 states that packaging and household contents waste (inboedelafval) are expressly excluded from this definition.","evidenceIds":["e1","e3"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 11°/1 (bouw- en sloopafval).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","Art. 5.2.16.3 § 3 (version from 1 July 2024, e3) is cited only for its statement on the scope of this definition; packaging from site deliveries is therefore other business waste, not construction and demolition waste.","For Flie: this definition can label a waste stream in a site's waste section; Flie does not classify a given waste.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 11°/1, of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9610a7fe-9db3-4e59-a214-d887233eb990

- inputSha256: `9756455b0b081930fc47ddacfd4ee756e79c66c2f8ae9b9530df7893d600e66d`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (cited), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9610a7fe-9db3-4e59-a214-d887233eb990","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 12° (version from 23 July 2026): a building material (bouwstof) is material that, depending on the application and where available, meets harmonised European technical construction standards, standard specifications, Flemish government rules, standardised technical construction specifications or other technical construction rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-873fb0821dd13c858368ac09","versionId":"1546414","versionStart":"2026-07-23","quote":"12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"A building material (bouwstof) means material that, depending on the application and where available, meets harmonised European technical construction standards or norms, standard specifications (standaardbestekken), rules of the Flemish government, standardised technical construction specifications or other technical construction rules.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 12° (bouwstof).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 12°, of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f

- inputSha256: `7295a719b44286d492e085616b13992b0bb995675e4331b846d13c39d985f339`
- dependencyDigests: `{"lk-9610a7fe-9db3-4e59-a214-d887233eb990": "9756455b0b081930fc47ddacfd4ee756e79c66c2f8ae9b9530df7893d600e66d"}`
- passages: flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (cited), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 88° (version from 23 July 2026): a shaped building material (vormgegeven bouwstof) is a building material that can contain a test piece with two of its three dimensions larger than 40 mm and that has a compressive strength of at least 9.0 N/mm², determined by the NBN test method adapted to the end product","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"88° vormgegeven bouwstof: een bouwstof die:\na) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;\nb) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-873fb0821dd13c858368ac09","versionId":"1546414","versionStart":"2026-07-23","quote":"12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;"}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"A shaped building material means a building material (a) that can contain a test piece with two of its three dimensions larger than 40 millimetres and (b) that has a compressive strength of at least 9.0 N/mm², determined by the test method of the NBN series adapted to the end product.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"quantities":[{"text":"Two of three dimensions above 40 mm; compressive strength at least 9.0 N/mm².","evidenceIds":["e1"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 88° (vormgegeven bouwstof).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","The archived text of 88° ends after point b); no further point is shown.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 88°, of the compound original, from the same archived passage."},{"type":"DEPENDS_ON","target":"lk-9610a7fe-9db3-4e59-a214-d887233eb990","evidenceIds":["e1","e3"],"note":"A shaped building material is defined as a 'bouwstof' with the listed properties; 'bouwstof' is defined in 12° (e3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98967093-2fbd-482e-8a41-02c99d9e0050

- inputSha256: `d525ef2694012df2f0c07dbf314c46ca298372a195a25411b718c5609227ace5`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (context), flemish-vlarema-2012/p-8c4d49dc9b4d69836b47340a (context), flemish-vlarema-2012/p-42d024095c1cc18de079bb61 (cited), flemish-vlarema-2012/p-e8620254906a638b9f84dd34 (context), flemish-vlarema-2012/p-45f7203ee3d5593e383bc1b0 (context), flemish-vlarema-2012/p-7ea746ca4eaceab8636be53d (cited), flemish-vlarema-2012/p-f53b9a1e3c385021bcc45eb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 84° and 85° (version from 23 July 2026) with arts. 6.1.2.1 § 1 (version from 8 April 2024) and 6.1.3.1 (version from 23 July 2026): a waste carrier is a person who professionally transports waste on behalf of third parties, including occasional transport as part of a broader professional activity, and must be registered for waste transport (OVAM keeps a public register); a waste producer that makes its own arrangements for its own waste is excluded from registration as collector, dealer or broker","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-42d024095c1cc18de079bb61","versionId":"1546451","versionStart":"2026-07-23","quote":"De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-42d024095c1cc18de079bb61","versionId":"1546451","versionStart":"2026-07-23","quote":"Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-7ea746ca4eaceab8636be53d","versionId":"1249646","versionStart":"2014-09-22","quote":"Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen."}],"actor":{"text":"A natural or legal person that professionally transports waste on behalf of third parties.","evidenceIds":["e2"]},"action":{"text":"Is the waste carrier to whom the registration duty of art. 6.1.2.1 § 1 applies (registration for the transport of waste, unless only in transit through the Flemish Region).","evidenceIds":["e2","e3"]},"conditions":[{"text":"Transport of waste means bringing waste from one place to another by public road, rail, waterway, air or pipeline.","evidenceIds":["e1"]},{"text":"Professional includes transport within a professional activity even when it is occasional and part of a broader activity, but the definition requires transport on behalf of third parties.","evidenceIds":["e2"]},{"text":"A collector, dealer or broker that transports waste itself also needs a carrier registration.","evidenceIds":["e6"]},{"text":"Carriers registered in Brussels, Wallonia or another EEA state are deemed registered if they have an enterprise number (Belgian) or VAT number (foreign), and must show this on request.","evidenceIds":["e7","e8"]},{"text":"OVAM publishes a register of carriers registered in the Flemish Region.","evidenceIds":["e4"]}],"exceptions":[{"text":"A waste producer that makes its own arrangements for the waste it produces is excluded from the registration duty as collector, dealer or broker.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 and art. 6.1.3.1 are shown in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024 and art. 6.1.4.1 (p-7ea746ca4eaceab8636be53d, outside the batch, context) from 22 September 2014. Later amendments were not verified.","Whether a contractor that takes its own site waste to a processor is a 'carrier' was not settled: the definition requires transport on behalf of third parties, which suggests a producer moving its own waste is not one, but a contractor carrying a client's or a subcontractor's waste may be. The producer remains bound by the general transport conditions (art. 6.1.1.1).","The registration duty itself, the application content and the electronic procedure are claimed in lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which left open whether a contractor carrying its own waste needs it; this proposition adds the definitions and the producer exclusion of art. 6.1.3.1 and does not repeat the procedure.","For Flie: the office could record each carrier's registration as stated by the carrier; Flie does not query the OVAM register.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, Art. 6.1.3.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666

- inputSha256: `a515597ad0d435ae76d64e75840f4bfcccd5d2274295b002555ccf7a88954f56`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-1873238f2a3be0f8dcba01e0 (context), flemish-vlarema-2012/p-c01ffbc7ada3ea6561c2732f (cited), flemish-vlarema-2012/p-e0f89f1c3f20b87b56179c08 (context), flemish-vlarema-2012/p-10b72ef9e354bb6d80be1779 (context), flemish-vlarema-2012/p-88f45a9bab34a643ea16d2b1 (cited), flemish-vlarema-2012/p-e787f5859422be3ef7b571da (cited), flemish-vlarema-2012/p-b1b768d2d9b8d8524ed4193f (context), flemish-vlarema-2012/p-be18b6b93f65bc655e5cda3b (context), flemish-vlarema-2012/p-545e0c9c1813f1601d674a9f (cited), flemish-vlarema-2012/p-e557cccc2d278e7480b07dc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666","kind":"obligation","title":"VLAREMA arts. 6.1.5.1 (version from 27 August 2021), 6.1.5.2 and 6.1.5.7 (versions from 1 July 2024): a system that issues digital identification forms for waste transport must be approved by OVAM on application of its manager through the DIGIPOST counter, with a checklist, a functional description and details of signature, access, archiving, security and inspection access, followed by a demonstration; OVAM decides within 30 calendar days after the demonstration; approval is not transferable, can be revoked, and approved systems exchange forms with an OVAM platform for interoperability","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-c01ffbc7ada3ea6561c2732f","versionId":"1431711","versionStart":"2021-08-27","quote":"Systemen die digitale identificatieformulieren afleveren moeten goedgekeurd worden door de OVAM. De beheerder van het systeem dient hiervoor een aanvraag tot goedkeuring in bij de OVAM. Hij dient zijn aanvraag in via het DIGIPOST webloket dat de OVAM ter beschikking stelt via haar website."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-c01ffbc7ada3ea6561c2732f","versionId":"1431711","versionStart":"2021-08-27","quote":"De OVAM stelt een register van goedgekeurde systemen voor het afleveren van digitale transportmeldingen ter beschikking via haar website."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"De aanvraag tot goedkeuring van het systeem voor het afleveren van digitale identificatieformulieren bevat tenminste volgende onderdelen:"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"De OVAM zal de aanvrager binnen de 20 kalenderdagen na ontvangst van het dossier uitnodigen voor een demonstratie van het systeem in de kantoren van de OVAM. Vertegenwoordigers van de toezichthoudende diensten zullen ook worden uitgenodigd voor deze demonstratie. De OVAM en de toezichthoudende diensten kunnen tijdens deze demonstratie vragen stellen. Als de OVAM of de toezichthouders dit nodig achten kan gevraagd worden om het aanvraagdossier aan te passen en verdere specificaties erin op te nemen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"Uiterlijk 30 kalenderdagen na de demonstratie en, indien van toepassing, na ontvangst van het aangepaste aanvraagdossier, neemt de OVAM een gemotiveerde beslissing en stuurt deze naar de aanvrager."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"Een goedkeuring van een systeem kan niet overgedragen worden aan een andere beheerder."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"De beheerder van een goedgekeurd systeem voor het afleveren van digitale identificatieformulieren brengt de OVAM op de hoogte van de gebruikers van het systeem. De eerste werkdag nadat een gebruiksovereenkomst is gesloten met een nieuwe gebruiker of de gebruiker het systeem verlaat, brengt de beheerder de OVAM daarvan op de hoogte. Dit gebeurt aan de hand van het ondernemingsnummer van de gebruiker en via de digitale tool die de OVAM ter beschikking stelt."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-e787f5859422be3ef7b571da","versionId":"1512918","versionStart":"2024-07-01","quote":"De opheffing van de goedkeuring is blijvend. Als een beheerder nadien opnieuw goedkeuring wil verkrijgen voor een systeem voor de aflevering en het beheer van digitale identificatieformulieren zal hij een volledig nieuw dossier moeten indienen en de goedkeuringsprocedure opnieuw doorlopen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-545e0c9c1813f1601d674a9f","versionId":"1512921","versionStart":"2024-07-01","quote":"De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"1° een checklist waarbij elk van de voorwaarden opgelegd in artikel 6.1.5.3. wordt afgetoetst en beschreven;\n2° een beschrijving van de functionele werking van het systeem voor het afleveren van digitale identificatieformulieren, waaruit blijkt dat voldaan is aan de voorwaarden opgelegd in artikel 6.1.5.3;\n3° een gedetailleerde beschrijving van volgende essentiële onderdelen van het systeem:\na) de manier van handtekening;\nb) de toegankelijkheid voor de diverse actoren, onder andere welke toestellen gebruikt kunnen worden, in welke formaten de gegevens ter beschikking worden gesteld van de gebruikers, de toezichthouders en andere bevoegde inspectiediensten;\nc) hoe de archivering van de gegevens gebeurt;\nd) een korte beschrijving van de gebruikte software en welke middelen voorzien zijn om de beveiliging, integriteit en de authenticiteit van het digitale identificatieformulier te garanderen, inclusief op welke wijze de wijzigingen aan het formulier gelogd worden;\ne) de wijze waarop de toezichthouders en andere bevoegde inspectiediensten op de plaats van de controle het elektronische identificatieformulier kunnen controleren: het model, de leesbaarheid en de authenticiteit;\nf) een beschrijving op welke manier toegang en inzage zal worden verleend aan de OVAM en de toezichthouders en andere bevoegde inspectiediensten, inclusief een korte handleiding."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-88f45a9bab34a643ea16d2b1","versionId":"1512918","versionStart":"2024-07-01","quote":"Als het systeem op eender welk moment niet blijkt te voldoen aan de opgelegde vereisten of als het systeem niet in overeenstemming blijkt te zijn met de beschrijving in het aanvraagdossier, kan de OVAM de goedkeuring van het systeem opheffen."}],"actor":{"text":"The manager (beheerder) of a system that issues digital identification forms for waste transport.","evidenceIds":["e1"]},"action":{"text":"Obtains OVAM approval before the system issues digital identification forms.","evidenceIds":["e1"]},"conditions":[{"text":"The application includes a checklist against art. 6.1.5.3, a functional description and details of the signature method, access and formats, archiving, software and security, on-site inspection and access for OVAM and supervisors.","evidenceIds":["e3","e10"]},{"text":"OVAM invites the applicant to a demonstration within 20 calendar days of receiving the file.","evidenceIds":["e4"]},{"text":"The manager notifies OVAM of each new or leaving user, by enterprise number, on the first working day after the user agreement is concluded or ended.","evidenceIds":["e7"]},{"text":"Approved systems exchange identification forms and changes with a central OVAM platform for interoperability.","evidenceIds":["e9"]},{"text":"OVAM publishes a register of approved systems.","evidenceIds":["e2"]},{"text":"Approval cannot be transferred to another manager; OVAM may revoke it if the system does not meet the requirements or the description in the application file, and a revocation is permanent.","evidenceIds":["e6","e11","e8"]}],"timing":[{"text":"OVAM takes a reasoned decision at the latest 30 calendar days after the demonstration (and any amended file).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 6.1.5.1 is shown in its version 'vanaf 2021-08-27', arts. 6.1.5.2 and 6.1.5.7 in versions from 1 July 2024. Later amendments were not verified.","Approval is not transferable to another manager; a revocation is permanent and a new approval needs a full new file.","For Flie: Flie is not an approved system and must not issue, sign or present digital identification forms; at most it can store a form number or a PDF produced by an approved system. Becoming an approved system would be an owner decision outside Flie's scope.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.5.2, Art. 6.1.5.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4

- inputSha256: `76a7b30cf80f2e4dceb01ab7541d02623782127467c41f8e4902e4e5e36c9221`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (cited), flemish-vlarema-2012/p-19ec794cb831d3552f859dba (cited), flemish-vlarema-2012/p-eb120c53ae92144f4734e27e (cited), flemish-vlarema-2012/p-c8d54c48a933c041df3713af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4","kind":"obligation","title":"VLAREMA arts. 5.2.8.7, 5.2.8.8 and 5.2.8.9 (versions from 1 June 2012): transformers whose fluids contain more than 0.05 % PCBs by weight may be cleaned only to bring the content below 0.05 % and if possible to at most 0.005 %, with a replacement fluid without PCBs that clearly carries less risk and without endangering later PCB disposal (for 0.05-0.005 % transformers the end goal is at most 0.005 %); PCBs must be offered for final processing to a permitted installation and disposed of by D8, D9, D10, D12 (only safe deep underground storage in rock for devices that cannot be cleaned) or D15; before PCBs or PCB devices are accepted for final processing, all precautions against fire are taken and PCBs are kept apart from combustible substances; separating PCBs for reuse and burning PCBs on ships are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :\n1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;\n2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;\n3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-f07e82666a72812b2b1b324e","versionId":"1191424","versionStart":"2012-06-01","quote":"§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.\nDe toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-eb120c53ae92144f4734e27e","versionId":"1191425","versionStart":"2012-06-01","quote":"De volgende activiteiten zijn verboden :\n1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;\n2° het verbranden van pcb's of gebruikte pcb's op schepen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-19ec794cb831d3552f859dba","versionId":"1191424","versionStart":"2012-06-01","quote":"§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen."}],"actor":{"text":"Holders of PCB transformers and the firms that clean them; whoever offers PCBs for final processing.","evidenceIds":["e1","e3"]},"action":{"text":"Clean PCB transformers only under the listed conditions, offer PCBs for final processing to a permitted installation under the allowed disposal operations, and refrain from the prohibited activities.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Cleaning aims at below 0.05 % and if possible at most 0.005 % PCBs; the replacement fluid contains no PCBs and clearly carries less risk; the fluid change does not endanger later PCB disposal.","evidenceIds":["e1"]},{"text":"For transformers at 0.05-0.005 % PCBs the conditions on the replacement fluid apply and the end goal is at most 0.005 %.","evidenceIds":["e2"]},{"text":"D12 is limited to safe, deep underground storage in rock formations and only for PCB devices that cannot be cleaned.","evidenceIds":["e3"]},{"text":"Before PCBs or PCB-containing devices are accepted for final processing by a permitted installation, all necessary precautions are taken to avoid any fire hazard; to that end the PCBs are kept separate from combustible substances (art. 5.2.8.8 § 2; the text names no actor).","evidenceIds":["e5"]}],"quantities":[{"text":"Thresholds of 0.05 % and 0.005 % PCBs by weight.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.7, 5.2.8.8 and 5.2.8.9 is shown in a single version (Codex version 1191423, 1191424 and 1191425, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.2.8.8 has two paragraphs; § 2 (fire precautions before acceptance) was outside the batch and was added on the second reading. The D codes refer to the list in art. 4.2.1 (annex-type list in passage p-4639c0922bab6861953d30ab), which was read only for D10 to D15.","Transformer cleaning is specialist work; for a general construction or electrical contractor the practical point is that PCB fluids and devices go to a permitted installation, which Flie can record only as the company's own note.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.8.7, Art. 5.2.8.8, Art. 5.2.8.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1455d25-04e9-474b-8b17-39a2f715c56d

- inputSha256: `03970c58d27aa4d2894b61670c4dcf0bf8202b2ba86ba41b54e7d075f17493b3`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9542163719486bb27636377c (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (cited), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1455d25-04e9-474b-8b17-39a2f715c56d","kind":"obligation","title":"VLAREMA art. 5.2.8.6 (version from 1 June 2012): in devices with mineral oil that may reasonably have been contaminated with PCBs during production or use, the PCB content of the oil must be measured when the device is opened for maintenance or repair, when its operating address or holder changes and when it is taken out of use; above 0.005 % PCBs by weight the device counts as a PCB-containing device","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-95f3e2616b1a54dab182fd4f","versionId":"1191422","versionStart":"2012-06-01","quote":"Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :\n1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;\n2° bij het veranderen van exploitatieadres van de toestellen;\n3° bij het veranderen van houder;\n4° bij het buiten gebruik stellen van de toestellen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-95f3e2616b1a54dab182fd4f","versionId":"1191422","versionStart":"2012-06-01","quote":"Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat."}],"actor":{"text":"Not named in the article; read as the holder of the device, and in practice relevant to whoever opens it for maintenance or repair.","evidenceIds":["e1"]},"action":{"text":"Have the PCB content of the mineral oil measured in the listed situations.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to devices with mineral oil for which it may reasonably be assumed that the oil was contaminated with PCBs during production or use.","evidenceIds":["e1"]},{"text":"Triggers: opening for maintenance or repair, change of operating address, change of holder, taking out of use.","evidenceIds":["e1"]}],"timing":[{"text":"At the moment of each listed event.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 0.005 % PCBs by weight in the mineral oil makes the device a PCB-containing device.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.6 is shown in a single version (Codex version 1191422, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Who must arrange the measurement is not stated; the reading that it is the holder is an inference. Whether a maintenance contractor carries its own duty is not established by this text.","Measurement methods and laboratory requirements are outside this passage and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.8.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26

- inputSha256: `c006722fad6eebfe89289f0ebb07584369f9ca39b51ea78504347d49a7fce38b`
- dependencyDigests: `{"lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f": "7295a719b44286d492e085616b13992b0bb995675e4331b846d13c39d985f339"}`
- passages: flemish-vlarema-2012/p-f607fb0027726663b862119b (context), flemish-vlarema-2012/p-4ea884d78be7df3cd13ba0d0 (cited), flemish-vlarema-2012/p-27d22b7550958b4c596182f6 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-452e00c74f4a40ba2b78068e (context), flemish-vlarema-2012/p-7f66c9b54f33c8add2a385aa (cited), flemish-vlarema-2012/p-bf9cab783203a8a1c3a3760d (cited), flemish-vlarema-2012/p-b01d554b6ecb156072f15239 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (cited), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-a535ec9ef7e867cac7f7e7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26","kind":"obligation","title":"VLAREMA art. 5.3.3.5 § 2 (version from 8 April 2024): a raw material (grondstof: by-product or end-of-waste material) used as a non-shaped building material is used according to the list of applications of soil materials for structural soil use in VLAREBO art. 171, unless the raw material declaration or, for recycled aggregates under the unit regulation, the delivery note provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-4ea884d78be7df3cd13ba0d0","versionId":"1499395","versionStart":"2024-04-08","quote":"§2. Het gebruik van een niet-vormgegeven bouwstof moet gebeuren volgens de lijst van toepassingen van bodemmaterialen voor bouwkundig bodemgebruik, vermeld in artikel 171 van het VLAREBO, tenzij het anders bepaald is in de grondstofverklaring of in de afleveringsbon in het geval van gerecycleerde granulaten onder het eenheidsreglement."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"88° vormgegeven bouwstof: een bouwstof die:\na) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;\nb) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-7f66c9b54f33c8add2a385aa","versionId":"1191447","versionStart":"2012-06-01","quote":"Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-f1db50ba7883f675d626fc35","versionId":"1249632","versionStart":"2014-09-22","quote":"De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bf9cab783203a8a1c3a3760d","versionId":"1191448","versionStart":"2012-06-01","quote":"Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen."}],"actor":{"text":"Whoever uses a raw material (by-product or end-of-waste material, such as certified recycled aggregates) as a non-shaped building material, in practice the contractor placing it.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Uses the raw material as a non-shaped building material according to the list of applications of soil materials for structural soil use in VLAREBO art. 171.","evidenceIds":["e1"]},"conditions":[{"text":"The building material is a raw material (grondstof: a by-product or a material that has reached end-of-waste status under arts. 36, 37 or 39 of the Materials Decree, art. 1.2.1 § 2, 35°) used as a building material: art. 5.3.3.5 sits in section 5.3 on materials that are not waste, whose art. 5.3.1.1 states that the section contains the conditions for the use of raw materials, and in subsection 5.3.3 on the use of raw materials as building materials (art. 5.3.3.1). Primary (virgin) building materials that are not raw materials in this sense are outside this article.","evidenceIds":["e3","e4","e5"]},{"text":"This rule is a use condition of section 5.3: under art. 5.3.1.2, if the use conditions of the section are not respected, or the raw materials are not used for the application stated in the raw material declaration, the materials concerned are regarded as waste (the waste rules that then apply are not covered by this record).","evidenceIds":["e6"]},{"text":"The building material is not a shaped building material as defined in art. 1.2.1 § 2, 88° (a building material that can contain a test piece with two of its three dimensions larger than 40 mm and has a compressive strength of at least 9.0 N/mm², determined by the NBN test method adapted to the end product).","evidenceIds":["e2"]}],"exceptions":[{"text":"The raw material declaration provides otherwise.","evidenceIds":["e1"]},{"text":"For recycled aggregates under the unit regulation, the delivery note provides otherwise.","evidenceIds":["e1"]}],"limitations":["Split from lk-736012fd-ae5c-44d4-9dba-e18267830f79 (LR5 improvement 2026-12-16); sibling successors lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b.","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.3.5 is shown in Codex version 1499395 'vanaf 2024-04-08' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","VLAREBO art. 171 (the list of applications) is archived in flemish-vlarebo-2007 but was not read for this record; which applications it allows is UNKNOWN here.","LR5 improvement 2026-12-16: both blind Opus final reviews of the package (run-lr5-opus-w20-g6-fa f1 and g6-fb f1, SCOPE) found that title, actor and conditions stated the rule for any building material although art. 5.3.3.5 governs only raw materials (grondstoffen) used as building materials; verified in the archived arts. 5.3.1.1 (version 1191447 from 1 June 2012), 5.3.3.1 (version 1249632 from 22 September 2014) and 1.2.1 § 2, 35° (version 1546414 from 23 July 2026). Title, actor and action are narrowed, a quoted scope condition is added and art. 5.3.1.2 (non-compliant use makes the material waste, version 1191448 from 1 June 2012) is added as a condition stating the consequence.","LR5 improvement 2026-12-16: the paraphrase of art. 1.2.1 § 2, 88° a) is corrected to 'can contain a test piece with two of its three dimensions larger than 40 mm' (g6-fb f2, MINOR).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-736012fd-ae5c-44d4-9dba-e18267830f79","evidenceIds":["e1"],"note":"Successor for art. 5.3.3.5 § 2 of the compound original, from the same archived passage."},{"type":"DEPENDS_ON","target":"lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f","evidenceIds":["e1","e2"],"note":"'Non-shaped' building material is the complement of the 'vormgegeven bouwstof' defined in art. 1.2.1 § 2, 88°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e2","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-6b06288c2c8d04321d5c69e3 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-3.De bepalingen van boek VI, titel 2 zijn van toepassing op werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, [1 wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk]1.
----------
(1)<KB 2025-12-19/29, art. 5, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK II. - Inventaris
```

### wellbeing-at-work-code-2017 p-a46095c2e8cf0a7d7c82e7fc (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-4.� 1. De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen (met inbegrip van de eventuele gemeenschappelijke delen), en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats. Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren [2 en uit andere bronnen, waaronder relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid]2.
De bepaling, bedoeld in het eerste lid, is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden.
[1 Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal, [2 na inkapseling van asbesthoudend materiaal,]2 en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld.]1
� 2. [1 Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in � 1 bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen.]1
----------
(1)<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6597dcf2955fd98eab96b849 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-5.[1 De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie.
Wanneer in het kader van de opmaak, de actualisering of de uitbreiding van deze inventaris monsters moeten worden genomen, wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5.
[3 Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]3]1
----------
(1)<KB 2023-02-12/02, art. 2, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2d82f22ddfead13acfa39e12 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-10.[1 � 1. De werkgever van een onderneming van buitenaf die bij een werkgever, een zelfstandige of een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten.
Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris, bedoeld in artikel VI.3-4, die relevant zijn voor het vermijden van de blootstelling aan asbest van de personen die de werken uitvoeren, en van andere personen die zich in de nabijheid van deze werkzaamheden bevinden.
Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in een materiaal of constructie, past hij de bepalingen van deze titel toe.
� 2. Indien tijdens de uitvoering van de werkzaamheden bedoeld in � 1, de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld, meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever.
De werkgever van de onderneming van buitenaf legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge�nventariseerd asbesthoudend materiaal kan voorkomen, en in alle mogelijk gecontamineerde zones. Deze zones worden duidelijk aangegeven en afgebakend overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, en er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen.
Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt [2 , het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast, en de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen]2.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe.]1
----------
(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK III. - Beheersprogramma
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### wellbeing-at-work-code-2017 p-d615debec3475752ed0d3d80 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-35. Het gezondheidsdossier wordt gedurende ten minste veertig jaar na het einde van de blootstelling bewaard.
Afdeling 4. - Informatie aan de werknemers
```

### wellbeing-at-work-code-2017 p-fa52c603c05858f286806d95 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-36. V��r elke werkzaamheid waarbij de werknemers tijdens hun werk worden blootgesteld aan asbest krijgen deze werknemers en het Comit� de gepaste voorlichting over :
1� de mogelijke risico's voor de gezondheid van blootstelling aan asbest;
2� de grenswaarde en de noodzaak van toezicht op het asbestgehalte in de lucht;
3� de voorschriften betreffende hygi�nische maatregelen, met inbegrip van het rookverbod;
4� de te nemen voorzorgsmaatregelen voor het dragen en gebruiken van beschermingsmiddelen en -kledij;
5� de bijzondere voorzorgsmaatregelen om de blootstelling aan asbest zo laag mogelijk te houden.
Ingeval van werkzaamheden uitgevoerd op tijdelijke of mobiele bouwplaatsen, wordt het Comit� regelmatig ingelicht.
Afdeling 5. - Opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Art. VI.3-37.[1 � 1. Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72, verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld.
Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld. De preventieadviseur-arbeidsarts en het Comit� geven een voorafgaand advies over het opleidingsprogramma en zijn uitvoering.
De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers.
� 2. De inhoud van deze opleiding is voor de werknemers gemakkelijk te begrijpen. Zij wordt afgestemd op de kenmerken van het beroep van de werknemers en de specifieke taken en werkmethoden die met het beroep gepaard gaan. Zij verschaft hun de nodige actuele kennis en vaardigheden inzake preventie en veiligheid, met name met betrekking tot:
1� de eigenschappen van asbest en de effecten van asbest op de gezondheid bij blootstelling aan asbest, met inbegrip van het synergetische effect van roken;
2� de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
3� de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
4� de vereisten en voorschriften inzake het gezondheidstoezicht;
5� de veilige werkmethoden, beschermingsmiddelen en meettechnieken;
6� het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen;
7� de noodprocedures, met inbegrip van eerste hulp op de bouwplaats;
8� de ontsmettingsprocedures;
9� de verwijdering van afvalstoffen;
10� de reglementering inzake de bescherming van werknemers tegen de blootstelling aan asbest.
� 3. Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest ingevolge de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is.
Het gebruikte les- en cursusmateriaal, en de documentatie die aantoont dat de lesgever voldoet aan deze voorwaarden, worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 4. Iedere werknemer die de opleiding heeft gevolgd, krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld, evenals de naam en kwalificatie van de lesgever.]1
----------
(1)<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>
Afdeling 6. - Algemene technische preventiemaatregelen
```

### fps-asbestos-faq p-a7d0cc0dfef8d6f3972b62e3 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Indien u als zelfstandige loodgieter/elektricien/bouwvakker/klusjesman/ ... in een bedrijf een opdracht gaat uitvoeren, is de werkgever van dat bedrijf verplicht u te informeren over de risico’s, en over de maatregelen die in dat bedrijf genomen worden om het welzijn van de werknemers te beschermen. U moet rekening houden met deze risico’s en de in het bedrijf geldende beschermingsmaatregelen ook naleven.
De werken mogen niet gestart worden zolang de relevante delen van de inventaris niet ter beschikking zijn gesteld.
Inventaris en beheersprogramma
Moet er altijd een inventaris worden opgemaakt? Wie moet dat doen?
Inventaris
De werkgever is verplicht een inventaris te laten opmaken van al het asbest en alle asbesthoudende materialen in alle delen van de gebouwen, met uitzondering van de moeilijk bereikbare gedeelten die onder normale omstandigheden geen blootstelling aan asbest kunnen veroorzaken. Daarnaast worden ook de asbestbevattende arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats in deze inventaris vermeld. De asbestinventarisverplichting voor werkgevers bestaat sinds 1995.
Voor het opstellen of uitbreiden van de inventaris moet de werkgever een beroep doen op een expert-asbestinventariseerder, namelijk:
een bevoegd persoon van een laboratorium dat erkend is voor de identificatie van asbestvezels in materialen, met actuele en grondige kennis van asbestmaterialen, toepassingen in gebouwen en technische installaties, en risicobeheersmaatregelen bij monsterneming;
een preventieadviseur gespecialiseerd in arbeidshygiëne, met dezelfde vereiste kennis en expertise;
een persoon die op basis van andere regelgeving, waaronder gewestelijke regelgeving (bijvoorbeeld een OVAM-asbestdeskundige), bevoegd is om asbest te inventariseren.
Een asbestinventaris mag intern worden opgesteld, op voorwaarde dat de inventariseerder onder één van bovenstaande categorieën valt.
Inventarissen die werden opgesteld vóór het in werking treden van het KB van 19 december 2025, blijven geldig.
Voor gebouwen die na 2001 zijn gebouwd, volstaat doorgaans een correcte vermelding van het bouwjaar om aan te tonen dat er bij de constructie geen asbesthoudende materialen werden gebruikt. Indien zich in het gebouw ook geen asbestverdachte arbeidsmiddelen of objecten bevinden, is geen verdere actie vereist.
In de thematische toelichting vindt u meer informatie over het beheer en de opvolging van de inventaris, en de bouwjaargebonden proportionaliteit.
Beheersprogramma
Wanneer uit deze inventaris blijkt dat er asbest in de onderneming aanwezig is, stelt de werkgever een beheersprogramma op. Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden. Het beheersprogramma omvat: een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal; de toe te passen preventiemaatregelen; de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden (b.v. verwijderen, fixeren, inkapselen, onderhouden, herstellen of). De prioriteit moet liggen bij verwijdering.
Ik ben aannemer en ga een privéwoning renoveren. Mogen mijn werknemers de werken zonder meer starten?
Neen. Een werkgever die bij een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vangen, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten. Het gaat dan wel enkel over de materialen die blootstelling voor de werknemers kunnen veroorzaken (bijvoorbeeld: bij de verwijdering van een asbestdak hoeft geen inventaris van het hele gebouw te worden opgesteld).
Er zijn twee mogelijkheden:
Duidelijk afgebakende werkzaamheden aan welomlijnde structuren, uitgevoerd door vakmensen die gespecialiseerd zijn in die structuren . Voorbeeld: verwijdering van een asbestverdacht dak.
```

### fps-asbestos-faq p-90de5414319118468b365f02 (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-0983d77f-6ce9-482c-9faf-28788e2d2239)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### flemish-vlarema-2012 p-200dcbfc6d5ca47685b49dcc (context by lk-5771bf44-8cef-4bd4-875d-51a313fb84d6, lk-6750c5e7-67f3-4877-926c-9c577c941ef6)

```text
...
```

### flemish-vlarema-2012 p-0c2d94aa895453ad34893682 (cited by lk-5771bf44-8cef-4bd4-875d-51a313fb84d6, lk-6750c5e7-67f3-4877-926c-9c577c941ef6)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten van verontreinigde bodemmaterialen in het kader van de controle op de volumebalans van de bodemmaterialen, afkomstig van grond-, bagger- of ruimingswerken aan de erkende bodembeheerorganisaties kunnen aantonen dat de verontreinigde bodemmaterialen naar een vergunde verwerker zijn afgevoerd.
Voor de bodemmaterialen die buiten het Vlaamse Gewest worden toegepast, moeten inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten kunnen aantonen dat de bodemmaterialen zijn overgebracht naar een inrichting die volgens de wetgeving die daar geldt, gemachtigd is om die bodemmaterialen te aanvaarden.
```

### flemish-vlarema-2012 p-1f374521b2c31a84e8e6b6ad (context by lk-5771bf44-8cef-4bd4-875d-51a313fb84d6, lk-6750c5e7-67f3-4877-926c-9c577c941ef6)

```text
...
```

### flemish-vlarema-2012 p-38bab989024fd1bf158785ea (context by lk-57e7a309-2e42-4a49-a5c7-c999839c8d09)

```text
De grondstofverklaring bevat de volgende gegevens :
1° het dossiernummer;
2° de identificatie van de aanvrager;
3° de identificatie van de grondstoffenproducent;
4° de naam van de grondstof en de beschrijving van het productieproces waaruit het oorspronkelijke materiaal is ontstaan;
5° de beoogde toepassing van de grondstof;
6° de voorwaarden voor het gebruik;
7° de geldigheidstermijn.
```

### flemish-vlarema-2012 p-0ef908ddeedf1dfae5ab60ee (cited by lk-57e7a309-2e42-4a49-a5c7-c999839c8d09)

```text
Tijdens het transport en de opslag van grondstoffen wordt door de houder van de grondstoffen, op verzoek, een bewijs van de grondstofverklaring voorgelegd aan de toezichthouder.
In de grondstofverklaring kan afgeweken worden van de verplichting, vermeld in het eerste lid.
De houder van de grondstofverklaring neemt de voorwaarden voor het gebruik van de grondstof, vermeld in de grondstofverklaring, op in een schriftelijke overeenkomst die wordt ondertekend door de houder van de grondstofverklaring en door elke gebruiker van de grondstof. Een wijziging van de voorwaarden moet meegedeeld worden aan elke gebruiker, en resulteert in een aanpassing van de schriftelijke overeenkomst die ondertekend wordt door de houder van de grondstofverklaring en door elke gebruiker van de grondstof die verder gebruik wil maken van de grondstof.
De grondstofverklaringen zijn beschikbaar in het webloket voor grondstofverklaringen op de website van de OVAM en in het online register, vermeld in artikel 2.4.3.2.
```

### flemish-vlarema-2012 p-f2c604880d50caedc44bab7d (context by lk-57e7a309-2e42-4a49-a5c7-c999839c8d09)

```text
§ 1. De OVAM kan de grondstofverklaring opheffen als :
1° de toezichthouder of de OVAM vaststelt, rekening houdend met alle systematische en toevallige fouten van de monsterneming en de analyse, dat de samenstelling van het materiaal niet voldoet aan de toepasselijke voorwaarden van dit besluit;
2° er zich wijzigingen voordoen aan onder meer het productieproces, de behandeling voor nuttige toepassing of de toepassing van het betreffende materiaal, waardoor het materiaal niet meer voldoet aan de voorwaarden van dit besluit.
3° het gebruik van de grondstof niet in overeenstemming is met de grondstofverklaring;
4° de grondstoffenproducent of in afwijking daarvan, de persoon die in zijn naam optreedt, niet voldoet aan de verplichtingen, vermeld in artikel 2.3.1.3/2;
5° in het aanvraagdossier van de grondstofverklaring inhoudelijk foutieve gegevens worden vermeld die bepalend waren voor de aflevering van de grondstofverklaring;
6° nieuwe wetenschappelijke kennis over de ongunstige effecten op het milieu of de menselijke gezondheid van de materialen die het voorwerp uitmaken van de grondstofverklaring, of vaststellingen op het terrein wijzen op verhoogde ongunstige effecten op het milieu of de menselijke gezondheid door het gebruik van de materialen die het voorwerp uitmaken van de grondstofverklaring.
De OVAM brengt de houder van de grondstofverklaring met een beveiligde zending op de hoogte van het voornemen tot opheffing.
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-5c47e001-8c1c-4f7d-9e4c-af02c29d9f3a, lk-904aa3bb-23d3-442e-96ee-9a3fe4066016, lk-9610a7fe-9db3-4e59-a214-d887233eb990, lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-5c47e001-8c1c-4f7d-9e4c-af02c29d9f3a, lk-904aa3bb-23d3-442e-96ee-9a3fe4066016, lk-9610a7fe-9db3-4e59-a214-d887233eb990, lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (cited by lk-5c47e001-8c1c-4f7d-9e4c-af02c29d9f3a, lk-904aa3bb-23d3-442e-96ee-9a3fe4066016, lk-9610a7fe-9db3-4e59-a214-d887233eb990, lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-c8d54c48a933c041df3713af (context by lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb, lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
De OVAM stuurt aan de verschillende overheden die belast zijn met de bescherming van het leefmilieu, de bescherming van de veiligheid van de werknemers en van de bevolking, op verzoek, een afschrift of een gedeeltelijk afschrift van de inventarissen, vermeld in artikel 5.2.8.1, eerste lid. De verstrekte gegevens kunnen alleen worden aangewend voor het doel waarvoor ze werden aangevraagd.
```

### flemish-vlarema-2012 p-c5b6bd54ce2227a44c9f78ec (cited by lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb)

```text
Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur.
```

### flemish-vlarema-2012 p-205b4fe2d1eedc4aa2055279 (cited by lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb)

```text
Afgedankte elektrische en elektronische apparatuur en andere toestellen die pcb-houdende onderdelen kunnen bevatten moeten zo verwerkt worden dat de pcb-houdende onderdelen selectief worden gedemonteerd en voor verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken. Onderdelen die mogelijk pcb's bevatten, moeten worden beschouwd als pcb-houdende onderdelen.
```

### flemish-vlarema-2012 p-2150826d80de8163a044068e (cited by lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb)

```text
Bij de vernieuwing van straatverlichting moeten de vrijgekomen condensatoren die pcb's kunnen bevatten, worden beschouwd als pcb-houdende condensatoren. Dergelijke condensatoren moeten voor de verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken.
```

### flemish-vlarema-2012 p-01a99287a0613d6ab41c87d1 (context by lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb)

```text
Het is verboden afgedankte apparatuur en recipiënten die ozonafbrekende stoffen, gefluoreerde broeikasgassen of resten van die stoffen bevatten, te verwerken zonder dat voorafgaandelijk een bewerking heeft plaatsgevonden als vermeld in artikel 5.2.2.5.2, § 9, van titel II van het VLAREM.
```

### flemish-vlarema-2012 p-1ccaf0bb6ceba0a3aa4a9fcc (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
§2. De sectorraad bestaat uit twee comités:
1° het technisch comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 6°. Dit technisch comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 1° en 2°, van het Materialendecreet;
2° het algemeen comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 7°. Het algemeen comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 3°, van het Materialendecreet.
```

### flemish-vlarema-2012 p-5c62fef5512df8eed5efd084 (cited by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant. De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent. De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen.
Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken.
```

### flemish-vlarema-2012 p-2066c36fb08e4da78d182688 (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen.
In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen. De OVAM baseert zich daarbij op de informatie die de inzamelaar, handelaar of makelaar aanlevert en die de performantie aantoont.
```

### flemish-vlarema-2012 p-6b440d07304bad0abd01c46d (context by lk-904aa3bb-23d3-442e-96ee-9a3fe4066016)

```text
§2. Als bij de visuele controle afvalstoffen worden waargenomen in de container voor gemengd bouw- en sloopafval waarvoor een nultolerantie met weigeringsplicht geldt, wordt het afval geweigerd en mag de inhoud van de recipiënt niet worden meegenomen door de inzamelaar, afvalstoffenhandelaar of -makelaar, of de door hem aangestelde vervoerder of niet worden aanvaard door de vergunde verwerker.
Voor volgende stromen geldt een nultolerantie met weigeringsplicht:
1° gevaarlijk afval;
2° AEEA;
3° KGA;
4° asbestcement, asbesthoudende en asbestverdachte materialen.
Er wordt een non-conformiteit opgemaakt zoals vermeld in artikel 5.2.16.5. De inzamelaar, afvalstoffenhandelaar of -makelaar of vergunde verwerker brengt de afvalstoffenproducent op de hoogte van de non-conformiteit en van de weigering en vraagt aan de afvalstoffenproducent om de afvalstoffen waarvoor nultolerantie geldt uit de recipiënt te verwijderen en als afzonderlijke fracties aan te bieden.
```

### flemish-vlarema-2012 p-faf06847c0103cc268b69249 (cited by lk-904aa3bb-23d3-442e-96ee-9a3fe4066016)

```text
§3. Als bij de visuele controle afvalstoffen worden waargenomen die volgens artikel 4.3.2 niet in aanmerking komen voor gemengde inzameling of die niet voldoen aan de definitie van bouw- en sloopafval, maar waarvoor geen nultolerantie met weigeringsplicht geldt zoals vermeld in paragraaf 2, dan maakt de inzamelaar, afvalstoffenhandelaar of -makelaar of vergunde verwerker een non-conformiteit op zoals vermeld in artikel 5.2.16.5 en moet hij vervolgens:
1° ofwel het afval weigeren, dat wil zeggen de inhoud van de recipiënt niet meenemen of niet aanvaarden;
2° ofwel het afval meenemen of aanvaarden. Vervolgens moet hij het afval nasorteren conform artikelen 5.2.16.6 en 5.2.16.7.
Deze verplichtingen zijn ook van toepassing als er verpakkingen en inboedelafval worden waargenomen bij deze visuele controle, aangezien deze afvalstoffen expliciet zijn uitgesloten van de definitie bouw- en sloopafval in artikel 1.2.1 11°/1.
```

### flemish-vlarema-2012 p-e0f7c0e664c29f10f9305d17 (context by lk-904aa3bb-23d3-442e-96ee-9a3fe4066016)

```text
§1. Een recipiënt voor gemengd bouw- en sloopafval moet steeds afgevoerd worden naar een vergunde inrichting, waar het inzamelrecipiënt wordt geledigd en ook de ondoorzichtige zakken en bigbags worden geledigd. De exploitant doet vervolgens een visuele controle van de volledige inhoud van het inzamelrecipiënt op het gescheiden aanbieden van afvalstoffen conform artikel 4.3.2.
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-9610a7fe-9db3-4e59-a214-d887233eb990, lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f, lk-98967093-2fbd-482e-8a41-02c99d9e0050, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f, lk-98967093-2fbd-482e-8a41-02c99d9e0050, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-9790a6e6-f4e2-4daf-b692-2eee7d3a0e8f, lk-98967093-2fbd-482e-8a41-02c99d9e0050, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars bijkomend :
1° informatie verstrekken aan de afvalstoffenproducenten over de afvalstoffen die verplicht gescheiden moeten worden aangeboden, als vermeld in artikel 4.3.2 en 4.3.4, en die afzonderlijk moeten worden gehouden bij de inzameling. Zij moeten daarbij informatie geven op maat van de individuele klant of minstens op maat van de sector;
1° /1 bij het inzamelen, het handelen of het makelen van bedrijfsrestval met de afvalstoffenproducent een contract afsluiten, met daarin duidelijke vermelding van de fracties, vermeld artikel 4.3.2, §1, en hun vooropgestelde inzamelwijze. Bij een aanpassing van de fracties vermeld artikel 4.3.2, §1 moet elke inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval deze contracten met zijn klanten stapsgewijs aanpassen vanaf de inwerkingtreding van deze nieuwe bepalingen: minstens 50% van de contracten moeten aangepast zijn na één jaar, minstens 75% na twee jaar en 100% na drie jaar. Verder moet de inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval handelen conform de bepalingen, vermeld in afdeling 5.5.;
1°/2 bij het inzamelen van papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies in dezelfde recipiënt op de wijze, vermeld in artikel 4.3.2, met de afvalstoffenproducent een contract sluiten waarin de samengevoegde fracties worden gespecificeerd en waarin vermeld wordt dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten, alsook de inhoud van de recipiënt overbrengen naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd. Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;
2° beschikken over en werken volgens een geactualiseerd intern kwaliteitsborgingssysteem, indien zij gevaarlijk afval inzamelen of erin handelen of makelen;
3° het gemeentelijk politiereglement over de inzameling van het huishoudelijk textielafval naleven;
4° voldoen aan de kwartaalmeldingen in het materialeninformatiesysteem zoals bepaald in onderafdelingen 7.3.2 en 7.3.3.
Het eerste lid, 1° /1, is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde samen met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
In afwijking van het eerste lid, 2°, geldt dat de OVAM niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht.
In afwijking van het eerste lid, 2°, geldt dat de kennisgever, vermeld in verordening (EU) 2024/1157, niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor de transporten waarvoor een goedgekeurde kennisgeving is gedaan.
De minister kan voor bepaalde niet-gevaarlijke afvalstoffen of voor bepaalde bedrijfssectoren specifieke voorwaarden vaststellen, waaronder de verplichting te beschikken over en te werken volgens een geactualiseerd intern kwaliteitsborgingssysteem.
```

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (cited by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

### flemish-vlarema-2012 p-e8620254906a638b9f84dd34 (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Deze afdeling is van toepassing op de grensoverschrijdende overbrengingen van afvalstoffen als die afvalstoffen onderworpen zijn aan de bepalingen, vermeld in verordening (EU) 2024/1157.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

### flemish-vlarema-2012 p-7ea746ca4eaceab8636be53d (cited by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn.
```

### flemish-vlarema-2012 p-f53b9a1e3c385021bcc45eb5 (context by lk-98967093-2fbd-482e-8a41-02c99d9e0050)

```text
Bijlage VIII bij het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en tot wijziging van diverse andere besluiten
Bijlage VIII. Lijst van milieu-inbreuken, in uitvoering van de artikelen 16.1.2, 1°, f) en 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :
Artikel
Wettelijke verplichting
3.2.1.1, § 6
Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de milieubeleidsovereenkomst of in het individuele afvalpreventie- en afvalbeheerplan.
3.2.1.1, § 7
De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop onder de titel "AANVAARDINGSPLICHT" is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1
De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten : 1° een individueel afvalpreventie- en afvalbeheerplan dat door de producenten ter goedkeuring aan de OVAM wordt voorgelegd volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een milieubeleidsovereenkomst als vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.2.
3.2.1.2, § 2, eerste lid
Het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bevat in elk geval : 1° maatregelen voor de kwalitatieve en kwantitatieve preventie en het hergebruik; 2° maatregelen voor de selectieve inzameling van de afvalstoffen; 3° maatregelen voor de optimale verwerking van de afvalstoffen; 4° maatregelen voor een goede registratie van de afvalstoffenstromen en onderbouwing van het behalen van de doelstellingen; 5° maatregelen voor de vergoeding van de rechtspersonen van publiek recht, van de kringloopcentra of van andere inzamelplaatsen; 6° maatregelen voor de sensibilisering van de diverse doelgroepen; 7° maatregelen voor eigen controlesystemen op de maatregelen, vermeld in 1° tot en met 6° ; 8° bepalingen over de rapportering aan de OVAM met betrekking tot alle maatregelen, vermeld in 1° tot en met 7° ; 9° maatregelen voor de financiering van de inzameling en de verwerking.
3.2.1.2, § 2, derde lid
Voor huishoudelijke afvalstoffen bevat het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een milieubeleidsovereenkomst kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1
De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat : 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling;
2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling;
3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert;
4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een milieubeleidsovereenkomst of in een individueel afvalpreventie- en afvalbeheerplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
```

### flemish-vlarema-2012 p-1873238f2a3be0f8dcba01e0 (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars van bedrijfsrestafval of vergunde verwerkers kunnen samenwerken om aan de voorwaarden, vermeld in deze afdeling te voldoen. In dat geval wordt contractueel vastgelegd:
1° voor welke vrachten restafval de samenwerking geldt;
2° welke actor de verantwoordelijkheid neemt voor welke verplichting, vermeld in deze afdeling, waarbij alle verplichtingen in de contracten worden opgenomen.
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in deze afdeling en overtreden ze elk afzonderlijk het verbrandingsverbod, vermeld in artikel 4.5.2, als ze bedrijfsrestafval aanleveren voor verbranding of bedrijfsrestafval verbranden dat niet conform afdeling 5.5 is beheerd.
```

### flemish-vlarema-2012 p-c01ffbc7ada3ea6561c2732f (cited by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Systemen die digitale identificatieformulieren afleveren moeten goedgekeurd worden door de OVAM. De beheerder van het systeem dient hiervoor een aanvraag tot goedkeuring in bij de OVAM. Hij dient zijn aanvraag in via het DIGIPOST webloket dat de OVAM ter beschikking stelt via haar website.
De OVAM stelt een register van goedgekeurde systemen voor het afleveren van digitale transportmeldingen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-e0f89f1c3f20b87b56179c08 (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
De gegevens van het transport moeten op het digitale identificatieformulier ingevuld worden voor vertrek van het transport en mogen vanaf het vertrek van het transport niet meer gewijzigd worden. Elke aanvulling wordt gelogd en ook dan worden de gegevens bevroren samen met de handtekening van degene die de wijziging/aanvulling heeft doorgevoerd.
De log van alle wijzigingen zoals datum, bron, wijziging/aanvulling die bij een formulier hoort wordt vanaf het moment van de controle en zo lang de toezichthouders en andere bevoegde inspectiediensten het nodig hebben, aan de inspectiediensten ter beschikking gesteld samen met de gegevens van het formulier of de visualisatie van het formulier.
```

### flemish-vlarema-2012 p-10b72ef9e354bb6d80be1779 (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Deze afdeling is niet van toepassing op dierlijke bijproducten als vermeld in het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgeleide producten, met uitzondering van artikel 6.1.1.4, eerste lid, 2° en vijfde lid, artikel 6.1.1.5, artikel 6.1.1.6, § 2, artikel 6.1.2.1, § 1, artikel 6.1.2.2 tot en met artikel 6.1.2.4, artikel 6.1.3.1, eerste en tweede lid, artikel 6.1.3.2 tot en met artikel 6.1.4.1.
```

### flemish-vlarema-2012 p-88f45a9bab34a643ea16d2b1 (cited by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
De aanvraag tot goedkeuring van het systeem voor het afleveren van digitale identificatieformulieren bevat tenminste volgende onderdelen:
1° een checklist waarbij elk van de voorwaarden opgelegd in artikel 6.1.5.3. wordt afgetoetst en beschreven;
2° een beschrijving van de functionele werking van het systeem voor het afleveren van digitale identificatieformulieren, waaruit blijkt dat voldaan is aan de voorwaarden opgelegd in artikel 6.1.5.3;
3° een gedetailleerde beschrijving van volgende essentiële onderdelen van het systeem:
a) de manier van handtekening;
b) de toegankelijkheid voor de diverse actoren, onder andere welke toestellen gebruikt kunnen worden, in welke formaten de gegevens ter beschikking worden gesteld van de gebruikers, de toezichthouders en andere bevoegde inspectiediensten;
c) hoe de archivering van de gegevens gebeurt;
d) een korte beschrijving van de gebruikte software en welke middelen voorzien zijn om de beveiliging, integriteit en de authenticiteit van het digitale identificatieformulier te garanderen, inclusief op welke wijze de wijzigingen aan het formulier gelogd worden;
e) de wijze waarop de toezichthouders en andere bevoegde inspectiediensten op de plaats van de controle het elektronische identificatieformulier kunnen controleren: het model, de leesbaarheid en de authenticiteit;
f) een beschrijving op welke manier toegang en inzage zal worden verleend aan de OVAM en de toezichthouders en andere bevoegde inspectiediensten, inclusief een korte handleiding.
Na de ontvangst van de aanvraag stelt de OVAM de toezichthoudende diensten in kennis van de indiening van een dossier en stuurt hen de volledige aanvraag voor advies door. De toezichthoudende diensten delen hun mondelinge advies mee aan de OVAM aan het einde van de demonstratie van het systeem.
De OVAM zal de aanvrager binnen de 20 kalenderdagen na ontvangst van het dossier uitnodigen voor een demonstratie van het systeem in de kantoren van de OVAM. Vertegenwoordigers van de toezichthoudende diensten zullen ook worden uitgenodigd voor deze demonstratie. De OVAM en de toezichthoudende diensten kunnen tijdens deze demonstratie vragen stellen. Als de OVAM of de toezichthouders dit nodig achten kan gevraagd worden om het aanvraagdossier aan te passen en verdere specificaties erin op te nemen.
Uiterlijk 30 kalenderdagen na de demonstratie en, indien van toepassing, na ontvangst van het aangepaste aanvraagdossier, neemt de OVAM een gemotiveerde beslissing en stuurt deze naar de aanvrager.
De OVAM brengt de toezichthoudende diensten en de andere gewesten op de hoogte van haar beslissing.
Een goedkeuring wordt verleend voor onbepaalde termijn. Elke wijziging van de beheerder van het systeem wordt op voorhand aan de OVAM gemeld.
Een goedkeuring van een systeem kan niet overgedragen worden aan een andere beheerder.
De beheerder van een goedgekeurd systeem voor het afleveren van digitale identificatieformulieren brengt de OVAM op de hoogte van de gebruikers van het systeem. De eerste werkdag nadat een gebruiksovereenkomst is gesloten met een nieuwe gebruiker of de gebruiker het systeem verlaat, brengt de beheerder de OVAM daarvan op de hoogte. Dit gebeurt aan de hand van het ondernemingsnummer van de gebruiker en via de digitale tool die de OVAM ter beschikking stelt. De technische beschrijving van de digitale tool wordt opgenomen in een standaardprocedure die de OVAM op haar website ter beschikking stelt.
De beheerder van het systeem brengt de OVAM op de hoogte van elke wijziging in de essentiële onderdelen van het systeem als vermeld in artikel 6.1.5.2, eerste lid, 3° en legt de wijziging ter goedkeuring voor aan de OVAM volgens de in dit artikel beschreven procedure voor de aanvraag van een goedkeuring.
Als het systeem op eender welk moment niet blijkt te voldoen aan de opgelegde vereisten of als het systeem niet in overeenstemming blijkt te zijn met de beschrijving in het aanvraagdossier, kan de OVAM de goedkeuring van het systeem opheffen. In dit geval stuurt de OVAM een aangetekende brief naar de beheerder van het systeem voor de aflevering van digitale identificatieformulieren met de mededeling dat de OVAM zich heeft voorgenomen om de goedkeuring op te heffen en de motieven die daartoe de aanleiding zijn geweest. De beheerder van het systeem voor de aflevering van digitale identificatieformulieren beschikt daarna over een termijn van veertien kalenderdagen om zijn verweermiddelen kenbaar te maken of om aan te tonen dat zijn zaken ondertussen in orde zijn gebracht. Hij kan vragen om gehoord te worden.
Als de verweermiddelen of de voorgestelde remediërende maatregelen niet voldoen beslist de OVAM tot de opheffing van de goedkeuring. De OVAM meldt dit met een aangetekende brief aan de beheerder van het systeem voor de aflevering van digitale identificatieformulieren, met vermelding van de motieven. De OVAM licht de gebruikers van het systeem in bij het versturen van het voornemen om de goedkeuring op te heffen.
```

### flemish-vlarema-2012 p-e787f5859422be3ef7b571da (cited by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
De opheffing van de goedkeuring is blijvend. Als een beheerder nadien opnieuw goedkeuring wil verkrijgen voor een systeem voor de aflevering en het beheer van digitale identificatieformulieren zal hij een volledig nieuw dossier moeten indienen en de goedkeuringsprocedure opnieuw doorlopen.
```

### flemish-vlarema-2012 p-b1b768d2d9b8d8524ed4193f (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Een systeem voor de aflevering van digitale identificatieformulieren moet voldoen aan de volgende voorwaarden:
1° het digitale identificatieformulier wordt door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen, ondertekend met een geavanceerde of gekwalificeerde elektronische handtekening, zoals bepaald in Verordening EU 910/2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG. Een methode van geavanceerde of gekwalificeerde handtekening houdt in dat de digitale ondertekening:
a) op unieke wijze is gekoppeld aan de ondertekenaar;
b) de mogelijkheid biedt de ondertekenaar te identificeren;
c) wordt gecreëerd met middelen die onder de exclusieve macht van de ondertekenaar vallen;
d) zodanig gekoppeld is aan de gegevens waarop ze betrekking heeft, dat een latere wijziging van de gegevens traceerbaar wordt;
1°/1 het digitale identificatieformulier wordt door de bestemmeling van het afval ondertekend door middel van een gewone elektronische handtekening die aangevuld wordt met gegevens die de betrouwbaarheid verhogen, zoals de geolocatie op het moment van de ondertekening. De bestemmeling van de afvalstoffen kan naast de gewone elektronische handtekening ook gebruikmaken van een geavanceerde of gekwalificeerde elektronische handtekening;
2° de gebruiksvoorwaarden van het systeem moeten vermelden dat de actor die verantwoordelijk is voor de opmaak van het identificatieformulier, verantwoordelijk is voor de gegevens in het systeem ongeacht wie de gegevens heeft ingebracht;
3° het digitale identificatieformulier dient de gegevens te bevatten en aan de voorwaarden te voldoen, opgenomen in artikel 6.1.1.2, § 2;
4° de gegevens vervat in het digitale identificatieformulier en de logbestanden met alle wijzigingsinformatie vanaf de start van het vervoer zijn toegankelijk voor elke daartoe gerechtigde partij;
5° de procedure voor het afleveren van het digitale identificatieformulier moet de integriteit van de daarin vervatte gegevens waarborgen vanaf het tijdstip waarop zij voor de eerste maal ondertekend wordt en in alle gevallen voor het transport aanvat. Bij elke extra ondertekening of aanvulling zal de integriteit van de gegevens opgenomen in het digitale identificatieformulier gewaarborgd zijn. De integriteit van gegevens staat vast als zij volledig en ongewijzigd zijn gebleven. De gegevens vervat in het digitale identificatieformulier en de logbestanden zijn uniek en hebben slechts betrekking op één transport;
6° de gegevens van het digitale identificatieformulier, alsook de logs van alle wijzigingen, moeten 5 jaar bewaard worden door de betrokken bedrijven. Dit betekent dat gebruikers die uit het systeem stappen nog vijf jaar de gegevens van de digitale identificatieformulieren moeten kunnen raadplegen. Als ervoor gekozen wordt om de gegevens van de digitale identificatieformulieren van de laatste vijf jaren te kopiëren naar een ander systeem, moeten de gegevens op dezelfde manier gevisualiseerd kunnen worden als vermeld in artikel 6.1.5.4, inclusief de gegevens van de log met de wijzigingen vanaf de start van het vervoer;
7° ...;
8° de beheerder van het systeem voor het afleveren van digitale identificatieformulieren is verplicht om elke gebruiker waarmee hij een gebruiksovereenkomst heeft afgesloten het systeem, te registreren in een register. De gebruikers worden geregistreerd aan de hand van hun ondernemingsnummer
```

### flemish-vlarema-2012 p-be18b6b93f65bc655e5cda3b (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Het register, vermeld in artikel 6.1.5.3, 8°, wordt op eenvoudige vraag aan de toezichthoudende overheid ter beschikking gesteld. De overeenkomsten voor toetreding tot het systeem zijn eveneens toegankelijk voor de toezichthoudende overheid indien deze nodig zijn om de rechtsgeldigheid van de elektronische handtekening te bewijzen.
```

### flemish-vlarema-2012 p-545e0c9c1813f1601d674a9f (cited by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Als er door de OVAM meerdere systemen voor het afleveren van digitale identificatieformulieren worden goedgekeurd, moet er een interoperabiliteit tussen de verschillende systemen voorzien worden waarbij een gemeenschappelijk formaat voor de uitwisseling van gegevens gebruikt wordt. Dat formaat wordt in een standaardprocedure vastgelegd die de minister heeft goedgekeurd. De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen.
```

### flemish-vlarema-2012 p-e557cccc2d278e7480b07dc3 (context by lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666)

```text
Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:
1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;
3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
4° voor buitenlandse vestigingseenheden: het identificatienummer van de onderneming, gecombineerd met het adres van de vestigingseenheid;
5° voor zeeschepen: het IMO-nummer of MMSI-nummer, gecombineerd met het adres van de ligplaats van het schip;
6° voor particulieren: de aanduiding “particulier”.
De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen.
Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4, lk-a1455d25-04e9-474b-8b17-39a2f715c56d)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4, lk-a1455d25-04e9-474b-8b17-39a2f715c56d)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

### flemish-vlarema-2012 p-f07e82666a72812b2b1b324e (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.
De toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd.
```

### flemish-vlarema-2012 p-19ec794cb831d3552f859dba (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen.
```

### flemish-vlarema-2012 p-eb120c53ae92144f4734e27e (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
De volgende activiteiten zijn verboden :
1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;
2° het verbranden van pcb's of gebruikte pcb's op schepen.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (context by lk-a1455d25-04e9-474b-8b17-39a2f715c56d)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-f607fb0027726663b862119b (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
§1. De bouwstof moet bij het gebruik een bouwtechnische functie vervullen. Bij het gebruik van de bouwstof op of in de bodem moet de bouwstof duidelijk visueel en planmatig te onderscheiden zijn van de bodem.
```

### flemish-vlarema-2012 p-4ea884d78be7df3cd13ba0d0 (cited by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
§2. Het gebruik van een niet-vormgegeven bouwstof moet gebeuren volgens de lijst van toepassingen van bodemmaterialen voor bouwkundig bodemgebruik, vermeld in artikel 171 van het VLAREBO, tenzij het anders bepaald is in de grondstofverklaring of in de afleveringsbon in het geval van gerecycleerde granulaten onder het eenheidsreglement.
```

### flemish-vlarema-2012 p-27d22b7550958b4c596182f6 (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
§3. Bouwstoffen komen niet in aanmerking voor het ophogen van terreinen en het aanvullen van bouwputten, tenzij het anders bepaald is in de grondstofverklaring.
Bouwstoffen die gebruikt worden in tijdelijke werfconstructies voor het toegankelijk maken of het inrichten van de werf moeten worden verwijderd voor de oplevering van de werken als ze hun functie hebben vervuld, tenzij ze binnen de werf als bouwstoffen kunnen gebruikt worden.
```

### flemish-vlarema-2012 p-452e00c74f4a40ba2b78068e (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
De kosten voor de inname en verwijdering van het olie- en vethoudend scheepsbedrijfsafval worden in eerste instantie betaald door de beheerders van de havens en de waterwegen. De beheerders kunnen die kosten verhalen op het Instituut voor het Transport langs de Binnenwateren vzw.
De beheerders van de havens en de waterwegen zijn verplicht om per kwartaal de volgende gegevens te rapporteren aan het Instituut voor het Transport langs de Binnenwateren vzw :
1° de totale hoeveelheid ingenomen en verwijderd olie- en vethoudend afval;
2° de totale inname- en verwijderingskosten voor de hoeveelheden, vermeld in 1°.
```

### flemish-vlarema-2012 p-7f66c9b54f33c8add2a385aa (cited by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen.
```

### flemish-vlarema-2012 p-bf9cab783203a8a1c3a3760d (cited by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.
De grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen.
```

### flemish-vlarema-2012 p-b01d554b6ecb156072f15239 (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
Het gebruik van behandeld zuiveringsslib is alleen toegelaten als aan de volgende voorwaarden wordt voldaan :
1° de concentraties in de bodem, bepaald volgens punt 4 en 5 van bijlage 2.3.1.D, overschrijden voor geen enkel metaal de concentraties, vermeld in bijlage 2.3.1.E;
2° de bodem bezit een pH-waarde die hoger is dan 6;
3° bij de toepassing op grasland of akkerland wordt injectie in de bodem toegepast of wordt het behandeld zuiveringsslib onmiddellijk ondergeploegd.
Het gebruik van behandeld zuiveringsslib is verboden :
1° op weideland dat wordt beweid of op velden voor de teelt van voedergewassen als die voedergewassen worden geoogst vóór het verstrijken van een wachttermijn van ten minste zes weken;
2° op groente- en fruitaanplant gedurende de groeiperiode, met uitzondering van de aanplant van fruitbomen;
3° op bodems die bestemd zijn voor de teelt van groenten of vruchten die normaliter in rechtstreeks contact met de bodem staan en die normaliter rauw worden geconsumeerd, gedurende een periode van tien maanden, voorafgaand aan de oogst en tijdens de oogst zelf;
4° in gebieden die volgens de vigerende plannen van aanleg overeenstemmen met een van de bestemmingen, opgesomd onder bestemmingstype I van het VLAREBO, in stadstuinen en op alle verstedelijkte plaatsen die toegankelijk zijn voor publiek.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (cited by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-vlarema-2012 p-a535ec9ef7e867cac7f7e7b5 (context by lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26)

```text
In het kader van een driejarig teeltplan mag om de drie jaar het drievoud gebruikt worden van de dosis, berekend op basis van de samenstelling en de gebruiksvoorwaarden, vermeld in bijlage 2.3.1.C.
```

