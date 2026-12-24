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
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 }
]
```

## lk-954eea35-8731-4c13-9971-9549ea222c8f

- inputSha256: `9fafeb1501b8bd574fae02bccafbdab0019e88ca3c685c8792d2a2d71744dd96`
- dependencyDigests: `{"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109": "358b6b2ba74932cb97e31b4fdaa75b6c48a56bbabac0566cbe09e56a75174f7f", "lk-6d54e53b-c7bf-4d7b-80a9-933101317647": "8588b694f4cd47de7a8f391ffd3fbd6ce93fccd54b9c9aaf6b15212c134a748b"}`
- passages: wellbeing-at-work-code-2017/p-aea4887fe9eb822efa3d7e31 (context), wellbeing-at-work-code-2017/p-d70f5c9d11185ed71d61ddcd (cited), wellbeing-at-work-code-2017/p-50f132e517411d13cc3f2d94 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-954eea35-8731-4c13-9971-9549ea222c8f","kind":"definition","title":"For tetanus vaccination at work, anti-tetanus vaccine is a vaccine of adsorbed tetanus anatoxin; basic vaccination is three successive intramuscular injections of 0.5 ml, the first two four to eight weeks apart and the third six to twelve months after the second; a booster is one intramuscular injection of 0.5 ml after the basic vaccination (Code art. VII.1-64)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"Voor de toepassing van deze onderafdeling dient te worden verstaan onder:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"waarvan de eerste twee worden uitgevoerd met een tussentijd van vier"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"acht weken en de derde, zes"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"twaalf maanden na de tweede inspuiting;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Definitions used by the subsection on tetanus vaccination (arts. VII.1-64 to VII.1-68) for workers, vaccinating doctors and the occupational physician.","evidenceIds":["e1"]},"action":{"text":"'Anti-tetanus vaccine' is a vaccine of adsorbed tetanus anatoxin; 'basic vaccination' is a series of three successive intramuscular injections of 0.5 ml anti-tetanus vaccine; 'booster' is one intramuscular injection of 0.5 ml anti-tetanus vaccine following the basic vaccination.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e8"]}],"quantities":[{"text":"Basic vaccination: three 0.5 ml injections, the second four to eight weeks after the first and the third six to twelve months after the second (the 'à' between the two numbers of each range is lost in the extraction).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Booster: one 0.5 ml injection.","evidenceIds":["e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Which workers need tetanus vaccination is set by art. VII.1-65 through annex VII.1-6, which is an image not extracted in the archived text, and by the risk analysis (chance of exposure to Clostridium tetani); which construction work is concerned was not verified.","Article without an amendment marker in the archived consolidation; its original date of entry into force was not verified.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-64 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e3","e7"],"note":"Atomic successor: art. VII.1-64 definitions (basic vaccination, booster)."},{"type":"DEFINES","target":"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109","evidenceIds":["e7"],"note":"Defines the booster ('rappelinenting') and basic vaccination used in art. VII.1-67."},{"type":"DEFINES","target":"lk-6d54e53b-c7bf-4d7b-80a9-933101317647","evidenceIds":["e7"],"note":"Defines the booster and basic vaccination used in art. VII.1-68."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VII.1-64, Art. VII.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109

- inputSha256: `358b6b2ba74932cb97e31b4fdaa75b6c48a56bbabac0566cbe09e56a75174f7f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-141a9705f394f7afb09aaf45 (context), wellbeing-at-work-code-2017/p-859d69ca649acc50257abb0c (cited), wellbeing-at-work-code-2017/p-c10238ebbe50b3d77a2d592c (context), wellbeing-at-work-code-2017/p-d70f5c9d11185ed71d61ddcd (context), wellbeing-at-work-code-2017/p-50f132e517411d13cc3f2d94 (cited), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (context), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (cited), wellbeing-at-work-code-2017/p-aea4887fe9eb822efa3d7e31 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109","kind":"deadline","title":"As long as workers keep doing work that requires compulsory tetanus vaccination, even partly or intermittently, they must have periodic tetanus boosters, each given ten years after the basic vaccination or the previous booster (Code art. VII.1-67)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-859d69ca649acc50257abb0c","quote":"Zolang zij, zelfs maar gedeeltelijk of met tussenpozen, werkzaamheden blijven verrichten die een verplichte inenting tegen tetanus vergen, moeten de werknemers periodiek rappelinentingen ondergaan."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-859d69ca649acc50257abb0c","quote":"Deze moeten tien jaar na de basis- of de vorige rappelinenting worden toegediend."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50f132e517411d13cc3f2d94","quote":"In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50f132e517411d13cc3f2d94","quote":"De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-078125df03800fbb177ac49e","quote":"Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-078125df03800fbb177ac49e","quote":"De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Workers who keep doing work that requires compulsory tetanus vaccination.","evidenceIds":["e1"]},"action":{"text":"Undergo periodic tetanus boosters.","evidenceIds":["e1"]},"conditions":[{"text":"Work requiring compulsory tetanus vaccination is the work listed in annex VII.1-6 for the undertakings listed there, and work in undertakings where the risk analysis shows a chance of exposure to Clostridium tetani (art. VII.1-65).","evidenceIds":["e3","e4"]},{"text":"Applies while the work continues, even partly or intermittently.","evidenceIds":["e1"]},{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. VII.1-61 (chapter XII, section 1, general provisions on vaccinations, which precede the tetanus subsection): a worker who is advised against a vaccination may, for as long as that temporary contra-indication lasts, do or keep doing the work without undergoing the booster; the vaccinating doctor must call the worker back in due time to give the desired immunity as soon as possible.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Each booster is given ten years after the basic vaccination or the previous booster.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Which workers need tetanus vaccination is set by art. VII.1-65 through annex VII.1-6, which is an image not extracted in the archived text, and by the risk analysis (chance of exposure to Clostridium tetani); which construction work is concerned was not verified.","Art. VII.1-65 also lets a worker prove sufficient immunity by a medical certificate instead of being vaccinated; art. VII.1-66 lets the vaccinating doctor decide whether a basic vaccination or a booster is needed and requires the first injection at the latest fourteen days after the worker starts the work, save contra-indication. Neither is stated as a separate record.","Art. VII.1-55 (chapter XII, section 1) separately forbids employers to employ or keep at work workers subject to compulsory vaccination who hold no valid vaccination card of art. VII.1-63 (passage p-6f8433e7545c1b70020c1128); that employer prohibition is not stated in this record.","For Flie: no medical data; at most an office-entered reminder date if a company asks, after a privacy review.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-67 only from the archived text.","LR5 improvement 2026-12-16 (run-lr5-opus-w13-874b-fix): added the temporary contra-indication exception of art. VII.1-61 and named the employer prohibition of art. VII.1-55 as context, after a blind final review (run-lr5-opus-w13-874b-fb) found the exceptions array empty.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e1","e2"],"note":"Atomic successor: art. VII.1-67 (ten-year booster while the work continues)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VII.1-67, Art. VII.1-65, Art. VII.1-1, Art. VII.1-61."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d54e53b-c7bf-4d7b-80a9-933101317647

- inputSha256: `8588b694f4cd47de7a8f391ffd3fbd6ce93fccd54b9c9aaf6b15212c134a748b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-859d69ca649acc50257abb0c (context), wellbeing-at-work-code-2017/p-c10238ebbe50b3d77a2d592c (cited), wellbeing-at-work-code-2017/p-b8e4aea47d81629084f67a13 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d54e53b-c7bf-4d7b-80a9-933101317647","kind":"deadline","title":"Without prejudice to art. VII.1-59, the occupational physician immediately gives a tetanus booster to a worker in whom, more than five years after the basic vaccination or the last booster, he finds a wound he thinks may lead to infection by Clostridium tetani (Code art. VII.1-68)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"Onverminderd de bepalingen van artikel VII.1-59, dient de [1 preventieadviseur-arbeidsarts]1 onmiddellijk een rappelinenting toe aan de werknemer bij wie hij meer dan vijf jaar na de basisinenting of de rappelinenting een wonde vaststelt waarvan hij denkt dat ze besmetting door Clostridium tetani tot gevolg kan hebben."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c10238ebbe50b3d77a2d592c","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician.","evidenceIds":["e1"]},"action":{"text":"Immediately give the worker a tetanus booster.","evidenceIds":["e1"]},"conditions":[{"text":"The physician finds, more than five years after the basic vaccination or the last booster, a wound he thinks may lead to infection by Clostridium tetani.","evidenceIds":["e1"]},{"text":"Without prejudice to art. VII.1-59 (before vaccinating, the vaccinating doctor asks about recent vaccinations and checks for contra-indications).","evidenceIds":["e1"]},{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e2"]}],"timing":[{"text":"Immediately, where more than five years have passed since the basic vaccination or the last booster.","evidenceIds":["e1"]},{"text":"The physician's title was amended by the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The article does not limit itself expressly to workers covered by art. VII.1-65; it sits in the tetanus subsection of title VII.1.","For Flie: no medical data and no wound records.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-68 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e1"],"note":"Atomic successor: art. VII.1-68 (physician's immediate booster after a risky wound)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-68, Art. VII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0048ee3a-e913-4bc0-8b63-905b3aff4370

- inputSha256: `ab4e2f7ea93f51807b1e03758940f6127e082f670f4bb95fd7c128e811abcbe1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b8e4aea47d81629084f67a13 (context), wellbeing-at-work-code-2017/p-515f4055cdc4a8686fc6d6ed (cited), wellbeing-at-work-code-2017/p-b8a154c1c369f0be9f0a79bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0048ee3a-e913-4bc0-8b63-905b3aff4370","kind":"obligation","title":"Codex on well-being at work art. VII.1-70: workers moved to another post in the same company are referred without delay to the occupational physician if the change requires the prescribed tuberculosis vaccination","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"moeten zonder verwijl naar de"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"worden verwezen indien zij, ingevolge die werkverandering, de voorgeschreven inenting tegen tuberculose moeten ondergaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"De werknemers die in eenzelfde onderneming aan een andere post worden verbonden"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-515f4055cdc4a8686fc6d6ed","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Not named in the text (workers 'must be referred'); read here as the employer moving a worker within the company.","evidenceIds":["e3"]},"action":{"text":"Refer the worker to the occupational physician.","evidenceIds":["e1","e2"]},"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-515f4055cdc4a8686fc6d6ed.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The vaccination and tuberculin-test duties of this subsection (art. VII.1-69, read as context) concern the companies and workers listed in annex VII.1-6 and companies where the risk analysis shows a chance of exposure to the tuberculosis bacillus; the annex is an image not included in the archived text, so which companies it lists is unknown here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-70. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a70cddcd-ba21-47a9-944f-627c4af862df

- inputSha256: `2cac7d063d6e4c6daa90768f492737084f99ba7b0e5a80594b3cc61ec6b086a2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-dbf52ac6ceec704ed159a042 (context), wellbeing-at-work-code-2017/p-e70a1865380e215119dee0af (cited), wellbeing-at-work-code-2017/p-dfb9ab5a79c742c3ac01f163 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a70cddcd-ba21-47a9-944f-627c4af862df","kind":"obligation","title":"Code on well-being at work art. VII.1-76: an employer whose workers are or may be exposed to biological agents through their work immediately informs the local TWW directorate of any accident or incident that may have released a biological agent able to cause infection or serious disease in humans; for activities with only possible unintentional exposure the duty applies unless the risk assessment shows it is not necessary (art. VII.1-18)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e70a1865380e215119dee0af","quote":"De werkgever moet de plaatselijke directie TWW onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens en dat een infectie of ernstige ziekte bij de mens kan veroorzaken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in vuilverwerkingsbedrijven;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in installaties voor de zuivering van afvalwater."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An employer within the scope of Codex book VII, title 1: work in which workers are or may be exposed to biological agents as a result of their work.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the local TWW directorate (well-being at work inspection) of the accident or incident.","evidenceIds":["e1"]},"conditions":[{"text":"An accident or incident has possibly led to the release of a biological agent that can cause infection or serious disease in humans; an incident without such a possible release does not trigger the duty.","evidenceIds":["e1"]}],"exceptions":[{"text":"Activities whose risk analysis shows no deliberate intention to work with or use a biological agent but possible unintentional exposure of the workers (indicative list in art. VII.1-18, second paragraph, including work in waste-processing undertakings and in waste-water treatment installations): art. VII.1-18 (version in force from 31 October 2024) applies arts. VII.1-33 to VII.1-81, including this art. VII.1-76, unless the risk assessment shows that this is not necessary.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Immediately.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e; passages: p-e70a1865380e215119dee0af (art. VII.1-76), p-5a8148887b3828d1b19372f6 (art. VII.1-1, scope), p-4a7c418b2750113797b2d824 (art. VII.1-10).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 15 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VII.1-10 requires the name list of workers exposed to group 3 or 4 agents in activities under art. VII.1-4 to mention, where applicable, the accidents or incidents of art. VII.1-76; that list duty is not modelled here. The form and content of the notice to the local directorate are not set by art. VII.1-76.","Flie must not send such notices.","LR5 improvement 2026-12-15: split from the compound record lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled two duties with different triggers and recipients; this record states the immediate incident notice (art. VII.1-76). Quotations re-checked against the archived text. The original keeps its text and history.","Art. VII.1-17 requires good occupational safety and hygiene practice where the risk analysis links the exposure only to a group 1 agent without identifiable health risk (passage p-ee077b1b70ee34f7e9520e45); whether that displaces art. VII.1-76 is not stated there and is left unknown.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final review run-lr5-opus-w5-abe9-fin-a (EXCEPTIONS, MAJOR), added the art. VII.1-18 risk-assessment exception for activities with possible unintentional exposure (passage p-edf28d32bf0df7f72e2dab72, in force 31 October 2024) and cited art. VII.1-17 (passage p-ee077b1b70ee34f7e9520e45).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e","evidenceIds":["e1"],"note":"Atomic successor: immediate notice of a possible release of a biological agent (Codex art. VII.1-76)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-18, Art. VII.1-76, Art. VII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194

- inputSha256: `d282716f0d73c9a795ddc6527380b5b21c3028c87a2cc412d953cae6db5273fd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9b050df0d528bca5f9bbb969 (cited), wellbeing-at-work-code-2017/p-2fcae9958bcfc8e2d636f7c2 (cited), wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (cited), wellbeing-at-work-code-2017/p-e70a1865380e215119dee0af (context), wellbeing-at-work-code-2017/p-dfb9ab5a79c742c3ac01f163 (cited), wellbeing-at-work-code-2017/p-a308f2d651a0b23d89f4a21a (cited), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194","kind":"obligation","title":"Code on well-being at work art. VII.1-80: an employer that has notified the general TWW directorate in advance of the first use of biological agents of group 2, 3 or 4 (arts. VII.1-77 to VII.1-79) notifies again when substantial changes in processes or procedures that may affect the workers' well-being make the earlier notification outdated; art. VII.1-18 applies this also to activities with possible unintentional exposure unless the risk assessment shows it is not necessary","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"De kennisgeving moet opnieuw plaatsvinden wanneer er in de proced"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"procedures wezenlijke veranderingen plaatsvinden die gevolgen kunnen hebben voor [1 het welzijn]1 van de werknemers en waardoor de eerdere kennisgeving wordt achterhaald."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dfb9ab5a79c742c3ac01f163","quote":"De werkgever meldt vooraf aan de algemene directie TWW, het gebruik, voor de eerste maal, van:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dfb9ab5a79c742c3ac01f163","quote":"Deze kennisgeving vindt ten minste dertig dagen v"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a308f2d651a0b23d89f4a21a","quote":"Er wordt ook vooraf kennis gegeven aan de algemene directie TWW van het gebruik voor de eerste maal van elk opeenvolgend biologisch agens van groep 4."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9b050df0d528bca5f9bbb969","quote":"Laboratoria die diagnostisch werk verrichten dat betrekking heeft op biologische agentia van groep 4, behoeven slechts een eerste kennisgeving van hun geplande werkzaamheden te doen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8704336d2f9d51d15d0b2191","quote":"De in de artikelen VII.1-77 tot VII.1-80 bedoelde kennisgeving omvat:"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in vuilverwerkingsbedrijven;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"werk in installaties voor de zuivering van afvalwater."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2fcae9958bcfc8e2d636f7c2","quote":"<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An employer that made a prior notification to the general TWW directorate under arts. VII.1-77 to VII.1-79 (first use of group 2, 3 or 4 agents, each successive group 4 agent, or a diagnostic group 4 laboratory's initial notification).","evidenceIds":["e3","e5","e6"]},"action":{"text":"Makes the notification again; the notification contains the items listed in art. VII.1-81 (employer name and enterprise number, prevention advisers, risk-analysis results, group of the agent, intended protective and preventive measures).","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Substantial changes in the processes or procedures take place that may affect the workers' well-being and make the earlier notification outdated.","evidenceIds":["e1","e2"]},{"text":"The notification renewed is one under arts. VII.1-77 to VII.1-79: the prior notification of first use of group 2, 3 or 4 agents, made at least thirty days before the work starts (VII.1-77), and the prior notification of each successive group 4 agent (VII.1-78).","evidenceIds":["e3","e4","e5","e7"]}],"exceptions":[{"text":"Activities whose risk analysis shows no deliberate intention to work with or use a biological agent but possible unintentional exposure of the workers (indicative list in art. VII.1-18, second paragraph, including work in waste-processing undertakings and in waste-water treatment installations): art. VII.1-18 (version in force from 31 October 2024) applies arts. VII.1-33 to VII.1-81, which include this renewal, unless the risk assessment shows that this is not necessary. How a notification of first use under arts. VII.1-77 to VII.1-80 applies to unintentional exposure is not settled by the text and is left unknown.","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Split in LR5 from lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e; passages: p-2fcae9958bcfc8e2d636f7c2 (art. VII.1-80), p-dfb9ab5a79c742c3ac01f163 (VII.1-77), p-a308f2d651a0b23d89f4a21a (VII.1-78), p-9b050df0d528bca5f9bbb969 (VII.1-79), p-8704336d2f9d51d15d0b2191 (VII.1-81).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 15 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VII.1-79 says laboratories doing diagnostic work with group 4 agents need make only an initial notification of their planned work; whether this also relieves them of renewal under art. VII.1-80, or only of the notification of each successive group 4 agent under art. VII.1-78, is not settled by the text and is left unknown. 'Substantial change' is not defined in the articles read. No deadline for the renewed notification is stated.","Art. VII.1-18 brings activities with possible unintentional exposure, such as some construction-related work in waste processing or waste-water treatment, within arts. VII.1-33 to VII.1-81 unless the risk assessment shows this is not necessary, so the text does not exclude construction work as such. Not triggered: exposure linked only to a group 1 agent without identifiable health risk, for which art. VII.1-17 requires good occupational safety and hygiene practice; the renewal presupposes a notification under arts. VII.1-77 to VII.1-79, which concern group 2, 3 or 4 agents. Flie must not send such notices.","LR5 improvement 2026-12-15: split from the compound record lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled two duties with different triggers and recipients; this record states the renewal of the prior notification (art. VII.1-80). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final review run-lr5-opus-w5-abe9-fin-a (SCOPE, MAJOR), replaced the statement that prior notification concerns only deliberate use by the scope rule of art. VII.1-18 (passage p-edf28d32bf0df7f72e2dab72, in force 31 October 2024) with its risk-assessment exception, and cited art. VII.1-17 (passage p-ee077b1b70ee34f7e9520e45) for the group 1 scenario.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e","evidenceIds":["e1","e2"],"note":"Atomic successor: renewal of the prior notification after substantial changes (Codex art. VII.1-80)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-18, Art. VII.1-80, Art. VII.1-77, Art. VII.1-78, Art. VII.1-79, Art. VII.1-81. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8

- inputSha256: `31e69aa385ec82a40be89e2032d82ce2648604e296d52c1fe20f2961f49b5031`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (context), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (cited), wellbeing-at-work-code-2017/p-bb82c00554ee8dcece5bfe62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8","kind":"obligation","title":"Codex on well-being at work art. VIII.1-1: when designing and adapting workstations the employer takes ergonomics into account to prevent musculoskeletal disorders, carrying out a risk analysis of biomechanical factors (force in gripping, lifting, pushing, pulling and carrying, repetitive movements, duration and frequency, awkward or static postures, movement range and speed, contact pressure) and of other workstation factors, and checks regularly and at least once a year, and after any change, whether the analysis must be updated","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"houdt de werkgever rekening met de ergonomie op het werk, teneinde MSA of andere gezondheidsproblemen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"het gebruik van kracht, inzonderheid bij grijpen, samendrukken, torsie, druk, vastgrijpen, tillen of laten zakken, duwen of trekken, dragen of verplaatsen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"repetitieve bewegingen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"de werkhoudingen, inzonderheid extreme, ongemakkelijke, ongunstige of statische houdingen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"De werkgever gaat regelmatig, en in elk geval"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"alsook bij elke wijziging die de blootstelling van werknemers aan musculoskeletale risico"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"voert de werkgever een risicoanalyse uit van de musculoskeletale risico"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"keer per jaar, na of de risicoanalyse geactualiseerd moet worden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"}],"actor":{"text":"Every employer.","evidenceIds":["e1"]},"action":{"text":"Take ergonomics into account and carry out a musculoskeletal risk analysis covering force, repetition, posture and other factors.","evidenceIds":["e1","e7","e2","e3","e4"]},"timing":[{"text":"Review regularly and at least once a year (the words 'één keer per jaar' are broken in the extraction), and after any change affecting exposure.","evidenceIds":["e5","e6","e8"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-836a02cbd6f57e985bee5f73.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Article inserted by the royal decree of 19 March 2024 (in force 25 May 2024). The yearly review is read from block 7471 where 'één' is broken by the extraction.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-25","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2806ae47-9e9f-4b92-9496-76f35b0217ea

- inputSha256: `27bf619307a7de415101f75a3f520c8003cb7f8509ae15c6f26d1ead885d022f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2806ae47-9e9f-4b92-9496-76f35b0217ea","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the occupational physician gives the worker concerned an adapted health assessment where the art. VIII.2-3, par. 2 survey or other instrument shows possible health problems (Codex arts. VIII.2-1 and VIII.2-5, 1°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker concerned undergoes an adapted health assessment by the occupational physician (preventieadviseur-arbeidsarts).","evidenceIds":["e9","e11"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The adapted health assessment is due where the survey or other instrument of art. VIII.2-3, par. 2 shows possible health problems; the ophthalmological trigger of art. VIII.2-5, 2° does not apply to this duty.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 1° (adapted health assessment). The special corrective device of item 2° is in lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 1° (adapted health assessment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-5, Art. VIII.1-6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42219bf6-cf67-457f-bebb-eeda2761fd3c

- inputSha256: `6d1ca59e4d9369eb188b09b2265dc77cc1e19b7857fe3885be5d325b8416211c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-c6ff6a29780dc041bb94340f (context), wellbeing-at-work-code-2017/p-1c91bbd6631bd448a4cfb83a (cited), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (context), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (cited), wellbeing-at-work-code-2017/p-bb82c00554ee8dcece5bfe62 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42219bf6-cf67-457f-bebb-eeda2761fd3c","kind":"obligation","title":"Codex on well-being at work art. VIII.1-6: workers exposed to musculoskeletal risks as referred to in art. I.4-1 § 2, 3°, b) are under appropriate health surveillance under book I title 4","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"te onderwerpen aan een passend gezondheidstoezicht."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"activiteit met welbepaald risico : elke activiteit of werkpost waarvoor uit de resultaten van de risicoanalyse het bestaan blijkt van :"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"een verband tussen de blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempogebonden werk en een identificeerbaar risico op een fysieke of mentale werkbelasting voor de werknemer;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"Daartoe voert de werkgever een risicoanalyse uit van de musculoskeletale risico's op het werk overeenkomstig artikel I.2-6"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers exposed to musculoskeletal risks at work as referred to in art. I.4-1, § 2, 3°, b) (an activity with a well-defined risk), not every worker who handles loads.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Place them under appropriate health surveillance under book I title 4.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where the results of the risk analysis show, for the activity or workstation, a link between exposure to an ergonomic load, a load linked to heavy work or monotonous and pace-bound work and an identifiable risk of physical or mental workload for the worker (art. I.4-1, § 2, 3°, b): activity with a well-defined risk); for musculoskeletal risks the employer makes that risk analysis under art. VIII.1-1, § 2.","evidenceIds":["e4","e5","e7"]}],"timing":[{"text":"Inserted by the royal decree of 19 March 2024, in force 25 May 2024.","evidenceIds":["e6"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-89e860f50072edaff5d037cc.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Negative scenario: a worker who handles loads or works in awkward postures, but for whose activity or workstation the risk analysis shows no such link and no identifiable risk, is not subject to this surveillance duty; book I title 4 may still apply on another ground (for example a safety function).","LR5 improvement 2026-12-16: a blind Opus review (run-lr5-opus-w13-874f-a, 16 December 2026; review b passed the record) found that the trigger was stated more broadly than the operative reference to art. I.4-1, § 2, 3°, b). The archived art. I.4-1 is now read and quoted; the condition and actor are narrowed to an activity with a well-defined risk shown by the risk analysis, with a negative scenario. The earlier note that art. I.4-1 was not read is removed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-25","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.1-6, Art. VIII.1-1, Art. I.4-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3

- inputSha256: `15542fc1c9d1f3548bc2b1eb00e3ebf375cc90508f3a6f460f55dffd7a9a270b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-291d6718ae798568b4910b4a (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (cited), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3","kind":"obligation","title":"Every worker at a display-screen workstation must receive training on how to use it before starting and whenever its organisation is substantially changed, and workers must receive all information on well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5; driver positions, transport and public systems, portable systems not used continuously at a workstation and small displays are excluded (Codex arts. VIII.2-1 and VIII.2-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers at display-screen workstations (reading: art. VIII.2-4 is worded passively and does not name the duty-holder; the employer is read as responsible, as under the general training and information duties of arts. I.2-21 and I.2-16 it refers to).","evidenceIds":["e1","e8"]},"action":{"text":"Give every worker prior training on how to use the display-screen workstation, and again whenever its organisation is substantially changed; give the workers all information on everything related to well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5.","evidenceIds":["e8","e9"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Training before use and each time the organisation of the workstation is substantially changed.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Applies to every worker at a screen workstation, not only habitual users; without prejudice to arts. I.2-21 (training) and I.2-16 (information).","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from the compound record lk-2c409d65-3142-4f92-b187-385ab3dc5d0c, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c409d65-3142-4f92-b187-385ab3dc5d0c","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-4, Art. VIII.1-6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc

- inputSha256: `27532fb904cc74e7c1bba54090fde73e6973fc75ddc5d6e3acb0f4e2faf039f6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the worker has a special corrective device related only to the screen work, at the employer's cost, where the ophthalmological examination requires it and a normal corrective device does not allow screen work (Codex arts. VIII.2-1 and VIII.2-5, 2°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"De kosten van dit speciale middel vallen ten laste van de werkgever."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker has a special corrective device related exclusively to the screen work concerned; the cost of that special device is borne by the employer.","evidenceIds":["e9","e11","e12"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The special corrective device is due only if the results of the ophthalmological examination require it and a normal corrective device does not allow work at a screen; the survey trigger of art. VIII.2-5, 1° does not apply to this duty.","evidenceIds":["e10"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 2° (special corrective device at the employer's cost). The adapted health assessment of item 1° is in lk-2806ae47-9e9f-4b92-9496-76f35b0217ea. The ophthalmological examination itself is not defined in art. VIII.2-5 and was not traced to another article. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 2° (special corrective device at the employer's cost)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VIII.1-6, Art. VIII.2-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36876e6e-132d-41ac-887d-795a2d5c9c04

- inputSha256: `7056ae22d83b131354c9be7f53d96e926c1738a68ac18ee5792628b6a0ccc2d4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-59dfc82d5fbbaab6cd74bbd5 (cited), wellbeing-at-work-code-2017/p-fc01a420ea9825a64b2e4b67 (cited), wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (context), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (context), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (cited), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36876e6e-132d-41ac-887d-795a2d5c9c04","kind":"obligation","title":"Codex on well-being at work art. VIII.3-2: an employer whose workers may handle loads manually carries out a risk analysis taking into account the listed load factors (too heavy or large, awkward, unstable, far from the trunk), physical effort, task demands (too frequent or long, insufficient rest, long distances, imposed pace), workplace conditions (lack of space, uneven or slippery floors, height differences, unstable ground, unsuitable climate) and individual factors (physical unsuitability, unsuitable clothing or shoes, insufficient knowledge or training)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"is er toe gehouden een risicoanalyse uit te voeren waarbij rekening gehouden wordt met de factoren vermeld in het tweede lid."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"te zwaar of te groot is;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"er zijn onvoldoende rust- of recuperatie-perioden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fc01a420ea9825a64b2e4b67","quote":"de bodem oneffen is, en dus een risico oplevert voor struikelen, of glad is"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fc01a420ea9825a64b2e4b67","quote":"onvoldoende of onaangepaste kennis of opleiding."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"De werkgever wiens werknemers kunnen belast worden met het manueel hanteren van lasten"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers whose workers may handle loads manually.","evidenceIds":["e7"]},"action":{"text":"Carry out a risk analysis taking into account the load, physical-effort, task, workplace and individual risk factors listed in art. VIII.3-2, second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The employer establishes the risk analysis and the prevention measures of arts. VIII.3-2 to VIII.3-4 after obtaining the advice of the competent prevention adviser, the prevention adviser-occupational physician and the Committee (art. VIII.3-5; the quote stops before the bracketed amendment marker, the rest of the sentence is read in the archived text).","evidenceIds":["e8"]}],"limitations":["Split on 2026-12-12 from lk-4430b8ac-d39c-4b97-ba5a-d560736d9621 (see relationships); evidence e1-e5 and e7 are that record's quotations of art. VIII.3-2.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","No weight limit is set in this article. Art. VIII.3-3 (avoiding manual handling) is in lk-4da83996-4e8e-426b-9159-a7641f8ed458; art. VIII.3-4 (measures that take this risk analysis into account where handling cannot be avoided) and art. VIII.3-7 (training and information, including on the individual factors of art. VIII.3-2, second paragraph, 5) are in lk-632bb23c-4f0c-40b1-a856-c496d55331f0.","LR5 improvement 2026-12-12: created as the atomic successor for the art. VIII.3-2 risk analysis after an independent review found the original joined it with the separate art. VIII.3-3 duty; the art. VIII.3-5 advice requirement added from the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4430b8ac-d39c-4b97-ba5a-d560736d9621","evidenceIds":["e1"],"note":"Atomic successor: the art. VIII.3-2 risk analysis, separated from the art. VIII.3-3 duty to avoid manual handling."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.3-5, Art. VIII.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4da83996-4e8e-426b-9159-a7641f8ed458

- inputSha256: `0f2644366fbd15d9df9471dfd4aeca28c358a50426189b08cd94de56afc6a5dd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fc01a420ea9825a64b2e4b67 (context), wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (cited), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (context), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (cited), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4da83996-4e8e-426b-9159-a7641f8ed458","kind":"obligation","title":"Codex on well-being at work art. VIII.3-3: the employer takes appropriate organisational measures and uses, or provides to workers, appropriate means, in particular work equipment for lifting loads, to avoid workers having to handle loads manually","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fd93665df07f2ffa71b96c27","quote":"passende organisatorische maatregelen te nemen, passende middelen te gebruiken, of zulke middelen aan de werknemers te bezorgen, inzonderheid arbeidsmiddelen voor het heffen van lasten, om te voorkomen dat de werknemers lasten manueel moeten hanteren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fd93665df07f2ffa71b96c27","quote":"De werkgever is ertoe gehouden passende organisatorische maatregelen te nemen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer (of workers who could otherwise have to handle loads manually).","evidenceIds":["e2"]},"action":{"text":"Take appropriate organisational measures, use appropriate means or provide such means to the workers, in particular work equipment for lifting loads, so that workers do not have to handle loads manually.","evidenceIds":["e1"]},"conditions":[{"text":"The employer establishes the risk analysis and the prevention measures of arts. VIII.3-2 to VIII.3-4 after obtaining the advice of the competent prevention adviser, the prevention adviser-occupational physician and the Committee (art. VIII.3-5; the quote stops before the bracketed amendment marker, the rest of the sentence is read in the archived text).","evidenceIds":["e3"]}],"limitations":["Split on 2026-12-12 from lk-4430b8ac-d39c-4b97-ba5a-d560736d9621 (see relationships); evidence e1 is that record's quotation e6 of art. VIII.3-3.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VIII.3-3 does not by its words depend on the art. VIII.3-2 risk analysis (lk-36876e6e-132d-41ac-887d-795a2d5c9c04); art. VIII.3-4 (where handling cannot be avoided, measures taking that analysis into account) is in lk-632bb23c-4f0c-40b1-a856-c496d55331f0. 'Manual handling of loads' is defined in art. VIII.3-1 (any transport or support of a load by one or more workers that, by its characteristics or unfavourable ergonomic conditions, involves risks, in particular of back injury); not quoted here.","LR5 improvement 2026-12-12: created as the atomic successor for the art. VIII.3-3 duty after an independent review found the original joined it with the art. VIII.3-2 risk analysis; the art. VIII.3-5 advice requirement added from the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4430b8ac-d39c-4b97-ba5a-d560736d9621","evidenceIds":["e1"],"note":"Atomic successor: the art. VIII.3-3 duty to avoid manual handling, separated from the art. VIII.3-2 risk analysis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.3-5, Art. VIII.3-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1

- inputSha256: `fbb350f6946d80951cd809d1927c34e6f0a2a62ad263ad161ba34aa9408f42f2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5537dac534d3dd69b3d043bd (context), wellbeing-at-work-code-2017/p-b01f47a96e0ad132888118b4 (cited), wellbeing-at-work-code-2017/p-ff689fac8d1002b20e3392ab (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1","kind":"obligation","title":"The employer must carry out a risk analysis of all night and shift work to find which night services involve special risks or physical or mental strain for the worker, determining and evaluating the causes and degree of reduced alertness and of increased biological activation (Codex art. X.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"de oorzaken en de graad van de verminderde waakzaamheid van de werknemer"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"de oorzaken en graad van de verhoging van de biologische activering"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"Een indicatieve lijst van de onder 1"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e1"]},"action":{"text":"Carry out a risk analysis of all night and shift work, taking account of the risks inherent in night or shift work, to identify the night services that involve special risks or physical or mental strain; in it determine, specify and evaluate (1) the causes and degree of the worker's reduced alertness and (2) the causes and degree of increased biological activation caused by such a night service. Annex X.1-1 gives an indicative list of such services.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The analysis is made 'without prejudice to' art. I.2-6 (the general risk analysis).","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3

- inputSha256: `f118448e1905b1aa5527db0590cb1cade73c4359226bd342d5e168ac3356b875`
- dependencyDigests: `{"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1": "fbb350f6946d80951cd809d1927c34e6f0a2a62ad263ad161ba34aa9408f42f2"}`
- passages: wellbeing-at-work-code-2017/p-b01f47a96e0ad132888118b4 (context), wellbeing-at-work-code-2017/p-ff689fac8d1002b20e3392ab (cited), wellbeing-at-work-code-2017/p-2c17d9be33ca30fd722732be (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3","kind":"obligation","title":"Where the art. X.1-2 risk analysis shows that a night service involves special risks or physical or mental strain, the employer must build in safeguards such as specific health surveillance, ergonomic adaptation of workstations and limiting those risks as far as possible; the measures are first submitted to the Committee for advice and form part of the global prevention plan (Codex art. X.1-3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"Als uit de resultaten van de in artikel X.1-2 bedoelde risicoanalyse blijkt dat een bepaalde nachtprestatie bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"moet de werkgever maatregelen nemen door waarborgen in te bouwen, zoals:"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"zorgen voor een gezondheidstoezicht dat specifiek is afgestemd op de bijzondere risico's"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"aanpassen van de werkposten op basis van ergonomische criteria;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"de bijzondere risico's en de lichamelijke of geestelijke spanningen zo veel mogelijk beperken"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"worden vooraf ter advies voorgelegd aan het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"maken integraal deel uit van het globaal preventieplan"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e2"]},"action":{"text":"Take measures by building in safeguards, such as (the list is open, 'zoals'): health surveillance specifically adapted to the special risks and strain; adapting workstations on ergonomic criteria; limiting the special risks and strain as far as possible, taking account of the risks inherent in all night and shift work and of the addition and combination of their effects. Submit the measures beforehand to the Committee for advice and include them in the global prevention plan (art. I.2-8).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The results of the art. X.1-2 risk analysis show that a particular night service involves special risks or physical or mental strain.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."},{"type":"DEPENDS_ON","target":"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1","evidenceIds":["e1"],"note":"Triggered by the result of the art. X.1-2 risk analysis recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12876869-2618-4a65-aa22-7713c85a11f2

- inputSha256: `672af4d6213326df74aba1b7c453f67754b9baf8aba706692026fbff43384878`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-4e7c387f5baf555b3ceff307 (context), wellbeing-at-work-code-2017/p-588799bebcab0eb6f45cbffd (cited), wellbeing-at-work-code-2017/p-e3834f1f5f8ceafa92884b1c (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12876869-2618-4a65-aa22-7713c85a11f2","kind":"obligation","title":"The employer must, through appropriate organisational measures, make the internal or external prevention service sufficiently available to night and shift workers to give them health protection suited to their work and equivalent to other workers, and take the measures needed to give them appropriate first aid (Codex art. X.1-6)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"dat de interne of externe dienst in voldoende mate beschikbaar zijn voor de nachtarbeiders en de werknemers in ploegendienst"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"De werkgever moet er via gepaste organisatorische maatregelen voor zorgen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"om die werknemers een graad van bescherming van hun gezondheid te garanderen die is afgestemd op de aard van hun werk en gelijkwaardig is aan die van de andere werknemers"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-588799bebcab0eb6f45cbffd","quote":"Hij moet eveneens de nodige maatregelen nemen om die werknemers de passende eerste hulpverlening te verschaffen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e1","e2"]},"action":{"text":"Through appropriate organisational measures, ensure that the internal or external prevention service is sufficiently available to night and shift workers to guarantee them a level of health protection suited to the nature of their work and equivalent to that of other workers; also take the measures needed to provide them with appropriate first aid.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The duty does not depend on the result of the art. X.1-2 risk analysis.","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6

- inputSha256: `d953dea3573b494f28cf92adc919160e6b6b15e5e0fd73c78830ec45be483042`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9f40e9dfdd82da0f12255ee2 (cited), wellbeing-at-work-code-2017/p-8d78495c948fabac909e9874 (cited), wellbeing-at-work-code-2017/p-28a852f03fde3fb452b13e4d (cited), wellbeing-at-work-code-2017/p-19c4a649fecb531e4f72e8ba (context), wellbeing-at-work-code-2017/p-ae2f42e3cec8ab8e80a74f71 (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (cited), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6","kind":"obligation","title":"Where the educational institution's risk analysis under art. X.4-10 shows that a candidate trainee needs a type of health surveillance or vaccinations, the institution has the prior health assessment or vaccinations carried out by the occupational physician of its own prevention service and sends the employer a copy of the assessment form; this chapter enters into force on a date set by the King, and no such date was found, so the rule's entry into force is unknown (Codex arts. X.4-11 and X.4-12)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d78495c948fabac909e9874","quote":"laat de onderwijsinstelling de voorafgaande gezondheidsbeoordeling of de inentingen uitvoeren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d78495c948fabac909e9874","quote":"In dat geval bezorgt de onderwijsinstelling aan de werkgever een afschrift van het formulier voor de gezondheidsbeoordeling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d78495c948fabac909e9874","quote":"Indien uit de resultaten van de risicoanalyse bedoeld in artikel X.4-10 blijkt dat de kandidaat-stagiair moet onderworpen worden aan een type van gezondheidstoezicht of aan inentingen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9f40e9dfdd82da0f12255ee2","quote":"Indien de kandidaat-stagiair in de onderwijsinstelling een activiteit uitvoert die gelijkaardig is aan de arbeid die hij zal uitvoeren bij de werkgever, is de onderwijsinstelling belast met de volgende opdrachten"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-28a852f03fde3fb452b13e4d","quote":"De bepalingen van dit hoofdstuk treden in werking op de datum bepaald door de Koning."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-697c2f04c62733f0f55cd0c8","quote":"Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d78495c948fabac909e9874","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The educational institution within title X.4 (art. X.4-1, X.4-2) of a candidate trainee; the employer is the recipient of the copy, not the bearer of the duty.","evidenceIds":["e1","e2","e6","e8"]},"action":{"text":"Have the prior health assessment or the vaccinations carried out by the occupational physician of the medical-surveillance department or section of the internal or external service the institution uses, and send the employer a copy of the health-assessment form.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope of title X.4 (art. X.4-1, X.4-2): the title applies to employers, trainees and educational institutions; a trainee is any pupil or student who, within a learning programme organised by an educational institution, actually performs work for an employer in conditions similar to that employer's workers, to gain professional experience; 'educational institution' excludes the institutions organising the vocational training referred to in art. 2, § 1, second paragraph, 1°, b) of the Act of 4 August 1996 (that Act provision was not read).","evidenceIds":["e6","e7","e8"]},{"text":"Applies where the candidate trainee performs, in the educational institution, an activity similar to the work he will perform for the employer (art. X.4-10, the condition of chapter IV), and the institution's risk analysis under art. X.4-10 shows that the candidate trainee must be subject to a type of health surveillance or to vaccinations.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Entry into force unknown: art. X.4-12 provides that the provisions of chapter IV (arts. X.4-10 to X.4-12) enter into force on the date set by the King. The archived consolidation records no such date and no implementing royal decree was found; do not treat this duty as current law until a royal decree setting the date is archived and read.","evidenceIds":["e5"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-8d78495c948fabac909e9874 (X.4-11), p-9f40e9dfdd82da0f12255ee2 (X.4-10), p-28a852f03fde3fb452b13e4d (X.4-12), p-697c2f04c62733f0f55cd0c8 (X.4-1), p-56cafdfa486867570ea6d84a (X.4-2).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text whose title note gives text updates to 3 June 2026 (archived copy). Amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. X.4-11 was amended by the royal decree of 14 May 2019 (term 'preventieadviseur-arbeidsarts', in force 21 June 2019); that amendment does not set the entry into force of chapter IV. A royal decree fixing the date under art. X.4-12 is not archived (unknown, not absent).","The in-force route by which an employer obtains a copy of a trainee's assessment form is art. X.4-6 § 2 (see lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff), not this article.","For Flie: the actor is the school, not the construction company; Flie must not show this as an obligation in force.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-6765-imp): split from the compound record lk-ccae8034-e05a-44a7-a8c2-deedc0826118, which two blind Opus initial reviews (run-lr5-opus-w13-6765-a and -b) found bundled rules with different actors, triggers or force status; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ccae8034-e05a-44a7-a8c2-deedc0826118","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. X.4-11, Art. X.4-10, Art. X.4-12, Art. X.4-1, Art. X.4-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff

- inputSha256: `d4993b6dc992931b16610f38512e05d583a5b0391fa2f2af74bc82cb6a0abbe5`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-f3e254fba98cf7a5d521d06f (context), wellbeing-at-work-code-2017/p-19c4a649fecb531e4f72e8ba (cited), wellbeing-at-work-code-2017/p-9f40e9dfdd82da0f12255ee2 (context), wellbeing-at-work-code-2017/p-06fad1d9b98f1f8943e2126a (context), wellbeing-at-work-code-2017/p-ed3a2f92096baed1c8e8220e (cited), wellbeing-at-work-code-2017/p-cdebd53359d222a75ba26592 (context), wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (context), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (cited), wellbeing-at-work-code-2017/p-95b2f096b9bad2d70f6c0a5b (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (cited), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff","kind":"financial","title":"An employer that uses the educational institution's external service for the health surveillance of its trainees owes a yearly contribution of EUR 61.13 multiplied by the number of trainees on its health-surveillance list, indexed under art. II.3-20 (Codex art. X.4-9)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"overeenkomstig de bepalingen van artikel II.3-20."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De basisspilindex bedraagt 101,02."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-697c2f04c62733f0f55cd0c8","quote":"Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer within title X.4 (art. X.4-1, X.4-2) that, under the derogation of art. X.4-6 § 2, uses the occupational physician of the educational institution's external service for the health surveillance of its trainees.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Pay a yearly contribution for the performance of the health surveillance of the trainees.","evidenceIds":["e1"]},"conditions":[{"text":"Scope of title X.4 (art. X.4-1, X.4-2): the title applies to employers, trainees and educational institutions; a trainee is any pupil or student who, within a learning programme organised by an educational institution, actually performs work for an employer in conditions similar to that employer's workers, to gain professional experience; 'educational institution' excludes the institutions organising the vocational training referred to in art. 2, § 1, second paragraph, 1°, b) of the Act of 4 August 1996 (that Act provision was not read).","evidenceIds":["e7","e8","e9"]},{"text":"Applies only where the employer uses the educational institution's external service (art. X.4-9) under art. X.4-6 § 2; otherwise each type of health surveillance is carried out by the employer's own internal or external service (art. X.4-6 § 1). Under art. X.4-6 § 2 a copy of the assessment form goes to the institution, which hands a copy to the employer and to the trainee.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"EUR 61.13 per trainee per year (base amount) multiplied by the number of trainees entered on the list of workers subject to health surveillance of art. I.4-5, § 1, 2°.","evidenceIds":["e1","e2"]},{"text":"Indexed under art. II.3-20: base pivot index 101.02; the amounts are adjusted to the pivot index each year on 1 January. The current indexed amount was not computed.","evidenceIds":["e3","e4","e10"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-19c4a649fecb531e4f72e8ba (X.4-9), p-358d534f264d2e6bf245f868 (X.4-6), p-06fad1d9b98f1f8943e2126a and p-ed3a2f92096baed1c8e8220e (II.3-20), p-697c2f04c62733f0f55cd0c8 (X.4-1), p-56cafdfa486867570ea6d84a (X.4-2).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text whose title note gives text updates to 3 June 2026 (archived copy). Amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. X.4-9 forms chapter III of title X.4 ('Specifieke tariefregeling'); the entry-into-force clause of art. X.4-12 concerns chapter IV (arts. X.4-10 to X.4-12), not this chapter. No transitional provision for the contribution was found in the archived text.","The sentence of art. II.3-20 on the pivot index refers to 'de bedragen in deze afdeling' (the minimum flat-rate contributions of book II); it applies to X.4-9 through the express reference in X.4-9, third paragraph. The pivot-index values after the base were not read.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-6765-imp): split from the compound record lk-ccae8034-e05a-44a7-a8c2-deedc0826118, which two blind Opus initial reviews (run-lr5-opus-w13-6765-a and -b) found bundled rules with different actors, triggers or force status; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ccae8034-e05a-44a7-a8c2-deedc0826118","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. X.4-6, Art. X.4-9, Art. 4, Art. X.4-1, Art. X.4-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-aea4887fe9eb822efa3d7e31 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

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

### wellbeing-at-work-code-2017 p-d70f5c9d11185ed71d61ddcd (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-64-. Voor de toepassing van deze onderafdeling dient te worden verstaan onder:
1� antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;
2� basisinenting: een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin, waarvan de eerste twee worden uitgevoerd met een tussentijd van vier � acht weken en de derde, zes � twaalf maanden na de tweede inspuiting;
3� rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting.
```

### wellbeing-at-work-code-2017 p-50f132e517411d13cc3f2d94 (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-65. In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen tetanus beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen tetanus ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df)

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

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-12876869-2618-4a65-aa22-7713c85a11f2, lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-141a9705f394f7afb09aaf45 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-66. De arts-inenter beslist of een basisinenting of een rappelinenting nodig is. Behalve in het geval van contra-indicatie, zal de eerste inspuiting met het vaccin plaatshebben uiterlijk veertien dagen nadat de werknemer met de uitvoering van bovenbedoelde werkzaamheden is begonnen.
```

### wellbeing-at-work-code-2017 p-859d69ca649acc50257abb0c (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647)

```text
Art. VII.1-67. Zolang zij, zelfs maar gedeeltelijk of met tussenpozen, werkzaamheden blijven verrichten die een verplichte inenting tegen tetanus vergen, moeten de werknemers periodiek rappelinentingen ondergaan. Deze moeten tien jaar na de basis- of de vorige rappelinenting worden toegediend.
```

### wellbeing-at-work-code-2017 p-c10238ebbe50b3d77a2d592c (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-6d54e53b-c7bf-4d7b-80a9-933101317647)

```text
Art. VII.1-68.Onverminderd de bepalingen van artikel VII.1-59, dient de [1 preventieadviseur-arbeidsarts]1 onmiddellijk een rappelinenting toe aan de werknemer bij wie hij meer dan vijf jaar na de basisinenting of de rappelinenting een wonde vaststelt waarvan hij denkt dat ze besmetting door Clostridium tetani tot gevolg kan hebben.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Onderafdeling 2.-. Inenting tegen tuberculose en tuberculinetest
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-b8e4aea47d81629084f67a13 (context by lk-6d54e53b-c7bf-4d7b-80a9-933101317647, lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-69.� 1. Behalve in het geval van contra-indicatie mogen in de ondernemingen waarvan de lijst is gegeven in bijlage VII.1-6, de in de tweede kolom van die lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, zelfs maar gedeeltelijk of met tussenpozen, als zij een tuberculinetest ondergaan en, indien deze test een negatief resultaat oplevert, jaarlijks opnieuw een tuberculinetest ondergaan.
Bij tuberculine-omslag neemt de [1 preventieadviseur-arbeidsarts]1 contact op met de behandelende arts van de werknemer om zich van een follow-up te vergewissen.
� 2. In diezelfde ondernemingen kunnen, op voorstel van de [1 preventieadviseur-arbeidsarts]1, gerechtvaardigd door een bijzondere epidemiologische toestand en na advies van het Comit�, de werknemers alleen aan het werk blijven indien zij een tuberculinetest met positief resultaat hebben ondergaan of indien zij in het bezit zijn van een geneeskundige verklaring waaruit blijkt dat zij sinds drie jaar tegen tuberculose zijn inge�nt.
� 3. De bepalingen van de � 1 en � 2 zijn ook van toepassing in de ondernemingen en instellingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan de bacil mycobacterium tuberculosis.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-515f4055cdc4a8686fc6d6ed (cited by lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-70.De werknemers die in eenzelfde onderneming aan een andere post worden verbonden, moeten zonder verwijl naar de [1 preventieadviseur-arbeidsarts]1 worden verwezen indien zij, ingevolge die werkverandering, de voorgeschreven inenting tegen tuberculose moeten ondergaan.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Onderafdeling 3.-. Inenting tegen hepatitis B
```

### wellbeing-at-work-code-2017 p-b8a154c1c369f0be9f0a79bf (context by lk-0048ee3a-e913-4bc0-8b63-905b3aff4370)

```text
Art. VII.1-71. Behalve in geval van contra-indicatie, mogen in de ondernemingen waarvan de lijst is gegeven in bijlage VII.1-6, de in de tweede kolom van die lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen hepatitis B beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen hepatitis B ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan het hepatitis B-virus.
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

### wellbeing-at-work-code-2017 p-e70a1865380e215119dee0af (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-76. De werkgever moet de plaatselijke directie TWW onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens en dat een infectie of ernstige ziekte bij de mens kan veroorzaken.
```

### wellbeing-at-work-code-2017 p-dfb9ab5a79c742c3ac01f163 (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-77. De werkgever meldt vooraf aan de algemene directie TWW, het gebruik, voor de eerste maal, van:
1� biologische agentia van groep 2;
2� biologische agentia van groep 3;
3� biologische agentia van groep 4.
Deze kennisgeving vindt ten minste dertig dagen v��r de aanvang van de werkzaamheden plaats.
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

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

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-a70cddcd-ba21-47a9-944f-627c4af862df, lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-9b050df0d528bca5f9bbb969 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-79. Laboratoria die diagnostisch werk verrichten dat betrekking heeft op biologische agentia van groep 4, behoeven slechts een eerste kennisgeving van hun geplande werkzaamheden te doen.
```

### wellbeing-at-work-code-2017 p-2fcae9958bcfc8e2d636f7c2 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-80.De kennisgeving moet opnieuw plaatsvinden wanneer er in de proced�s of procedures wezenlijke veranderingen plaatsvinden die gevolgen kunnen hebben voor [1 het welzijn]1 van de werknemers en waardoor de eerdere kennisgeving wordt achterhaald.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8704336d2f9d51d15d0b2191 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-a308f2d651a0b23d89f4a21a (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194)

```text
Art. VII.1-78. Er wordt ook vooraf kennis gegeven aan de algemene directie TWW van het gebruik voor de eerste maal van elk opeenvolgend biologisch agens van groep 4.
```

### wellbeing-at-work-code-2017 p-836a02cbd6f57e985bee5f73 (cited by lk-0800be5b-b37a-4cf1-9494-1c2f9e40c194, lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-bb82c00554ee8dcece5bfe62 (context by lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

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

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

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

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-775b658c9ba44fef40be8e37 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-36876e6e-132d-41ac-887d-795a2d5c9c04)

```text
Art. VIII.3-1. Voor de toepassing van deze titel wordt onder manueel hanteren van lasten verstaan, elke handeling waarbij een last door ��n of meer werknemers wordt vervoerd of ondersteund, zoals het optillen, neerzetten, duwen, trekken, dragen of verplaatsen van een last, en die vanwege de kenmerken ervan of ergonomisch ongunstige omstandigheden risico's inhoudt voor de werknemers, met name voor rugletsels.
```

### wellbeing-at-work-code-2017 p-c6ff6a29780dc041bb94340f (context by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

```text
Art. I.3-66. De algemene directie HUA wordt aangeduid om de beslissingen van de rechtsmachten betreffende hoofdstuk Vbis van de wet, zoals voorzien in artikel 32octiesdecies van de wet, in ontvangst te nemen.
TITEL 4. - MAATREGELEN IN VERBAND MET HET GEZONDHEIDSTOEZICHT OP DE WERKNEMERS
HOOFDSTUK I. - Toepassingsgebied, definities en doelstellingen
```

### wellbeing-at-work-code-2017 p-1c91bbd6631bd448a4cfb83a (cited by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

```text
Art. I.4-1.� 1. Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing.
� 2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder :
1� veiligheidsfunctie : elke werkpost waar gebruik wordt gemaakt van arbeidsmiddelen, waar motorvoertuigen, kranen, rolbruggen, hijstoestellen van welke aard ook, of machines die gevaarlijke installaties of toestellen in werking zetten, bestuurd worden of nog waar dienstwapens worden gedragen, voor zover het gebruik van die arbeidsmiddelen, het besturen van die werktuigen en installaties of het dragen van die wapens [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf, in gevaar kan brengen;
2� functie met verhoogde waakzaamheid : elke werkpost die bestaat uit het permanent toezicht op de werking van een installatie en waar een gebrek aan waakzaamheid tijdens de uitvoering van het toezicht, [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf in gevaar kan brengen;
3� activiteit met welbepaald risico : elke activiteit of werkpost waarvoor uit de resultaten van de risicoanalyse het bestaan blijkt van :
a) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de blootstelling aan een fysisch agens, een biologisch agens of een chemisch agens;
b) een verband tussen de blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempogebonden werk en een identificeerbaar risico op een fysieke of mentale werkbelasting voor de werknemer;
c) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk;
4� de adviserend [1 arts]1 : elke [1 arts]1 die tussenkomt bij de beoordeling van de medische geschiktheid van de werknemer overeenkomstig de desbetreffende sociale zekerheidsreglementering.
[3 5� Arbeidspotentieel: het veronderstelde vermogen van een arbeidsongeschikte werknemer om aangepast of ander werk te verrichten, beoordeeld op basis van informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, met het oog op het eventueel opstarten van een re-integratietraject door de werkgever.]3
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 15, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-17/05, art. 1, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-de461527ff030cc0d5f9a92b (context by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

```text
Art. I.4-2.Het gezondheidstoezicht op de werknemers heeft tot doel de gezondheid van de werknemers te bevorderen en te behouden door risico's te voorkomen. Dit gebeurt door het stellen van preventieve handelingen, waardoor de [1 preventieadviseur-arbeidsarts]1 in staat is om :
a) de tewerkstellingskansen te bevorderen voor iedereen, inzonderheid door het voorstellen aan de werkgever van aangepaste werkmethodes, van aanpassingen van de werkpost en door het zoeken naar aangepast werk, ook voor werknemers met een beperkte arbeidsgeschiktheid;
b) zo vroeg mogelijk beroepsziekten en arbeidsgebonden aandoeningen op te sporen;
c) de werknemers te informeren en te adviseren over de aandoeningen en gebreken waardoor zij eventueel zijn getroffen;
d) mee te werken aan het opsporen en het onderzoeken van de risicofactoren voor beroepsziekten en arbeidsgebonden aandoeningen;
e) te vermijden dat werknemers worden tewerkgesteld aan taken waarvan zij, wegens hun gezondheidstoestand, normaal de risico's niet kunnen dragen;
f) te vermijden dat personen tot het werk worden toegelaten die getroffen zijn door ernstige besmettelijke aandoeningen of die een gevaar betekenen voor de veiligheid van de andere werknemers;
g) de beslissing inzake de arbeidsgeschiktheid van een werknemer op het ogenblik van het medisch onderzoek te staven, door rekening te houden met :
1� de veiligheidsfunctie of functie met verhoogde waakzaamheid die hij daadwerkelijk uitoefent of zal uitoefenen, en die de gezondheid en veiligheid van andere werknemers in gevaar kan brengen;
2� de activiteit met welbepaald risico die zijn gezondheid aantast of kan aantasten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK II. - Verplichtingen van de werkgever in verband met de toepassing en de uitvoering van het gezondheidstoezicht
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

### wellbeing-at-work-code-2017 p-59dfc82d5fbbaab6cd74bbd5 (cited by lk-36876e6e-132d-41ac-887d-795a2d5c9c04)

```text
Art. VIII.3-2. De werkgever wiens werknemers kunnen belast worden met het manueel hanteren van lasten is er toe gehouden een risicoanalyse uit te voeren waarbij rekening gehouden wordt met de factoren vermeld in het tweede lid.
Het manueel hanteren van een last kan een risico opleveren, met name voor rugletsel, in de volgende gevallen :
1� wanneer de last :
- te zwaar of te groot is;
- onhandig of moeilijk vast te pakken is;
- onstabiel is of de inhoud ervan kan gaan schuiven;
- zo ligt dat hij op een afstand van de romp of met voorovergebogen of verdraaide romp gehouden of gehanteerd moet worden;
- door zijn vorm en/of consistentie, met name in geval van stoten, voor de werknemer letsels kan veroorzaken;
2� wanneer de lichamelijke inspanning :
- te groot is;
- slechts mogelijk is door een draaiende beweging van de romp;
- kan leiden tot een plotselinge beweging van de last;
- wordt uitgevoerd met het lichaam in onstabiele positie;
3� wanneer de taak ��n of meer van de volgende vereisten stelt :
- er moeten lichamelijke inspanningen worden verricht die met name de wervelkolom te vaak of te langdurig belasten;
- er zijn onvoldoende rust- of recuperatie-perioden;
- de lasten moeten over te grote afstanden worden opgetild, neergezet of gedragen;
- het werktempo wordt bepaald door een proces dat door de werknemer niet kan worden aangepast;
4� wanneer de kenmerken van de arbeidsplaats en van de arbeidsomstandigheden het risico kunnen doen toenemen doordat :
- er niet genoeg ruimte is, met name in verticale richting, om het werk te verrichten;
```

### wellbeing-at-work-code-2017 p-fc01a420ea9825a64b2e4b67 (cited by lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458)

```text
- de bodem oneffen is, en dus een risico oplevert voor struikelen, of glad is, zodat de werknemer erop kan uitglijden met het schoeisel dat hij draagt;
- de ruimte of de arbeidsplaats zodanig is dat de werknemer de lasten niet manueel kan hanteren op een veilige hoogte of in een gunstige houding;
- de bodem of de werkplek hoogteverschillen vertoont, zodat de last op verschillende hoogten moet worden gehanteerd;
- de bodem of het steunpunt onstabiel is;
- de temperatuur, luchtvochtigheid of luchtcirculatie niet aangepast is;
5� wanneer de volgende individuele risicofactoren aanwezig zijn :
- lichamelijke ongeschiktheid voor het uitvoeren van de taak;
- onaangepastheid van de kledij, de schoenen of andere persoonlijke uitrusting;
- onvoldoende of onaangepaste kennis of opleiding.
```

### wellbeing-at-work-code-2017 p-fd93665df07f2ffa71b96c27 (cited by lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458)

```text
Art. VIII.3-3. De werkgever is ertoe gehouden passende organisatorische maatregelen te nemen, passende middelen te gebruiken, of zulke middelen aan de werknemers te bezorgen, inzonderheid arbeidsmiddelen voor het heffen van lasten, om te voorkomen dat de werknemers lasten manueel moeten hanteren.
```

### wellbeing-at-work-code-2017 p-044a3916da8156f99cd36d90 (context by lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458)

```text
Art. VIII.3-4.Wanneer niet kan worden voorkomen dat de werknemers lasten manueel moeten hanteren, treft de werkgever de volgende maatregelen, waarbij hij rekening houdt met de risicoanalyse bedoeld in artikel VIII.3-2:
1� hij richt de werkposten zodanig in dat het hanteren kan gebeuren in optimale voorwaarden betreffende [1 het welzijn]1;
2� hij ziet er op toe dat de risico's voor met name rugletsel, worden voorkomen of beperkt door passende maatregelen te treffen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0b1e44420158142497a03921 (cited by lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458)

```text
Art. VIII.3-5.De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de [1 preventieadviseur-arbeidsarts]1 en dat van het Comit� te hebben ingewonnen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9b508560336bb57d9a463215 (context by lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-4da83996-4e8e-426b-9159-a7641f8ed458)

```text
Art. VIII.3-6. De werkgever informeert de werknemers over alle maatregelen die, in toepassing van deze titel, betreffende het manueel hanteren van lasten worden genomen.
De werknemers ontvangen inzonderheid algemene aanwijzingen en, telkens wanneer het mogelijk is, nauwkeurige inlichtingen betreffende het gewicht van de last en het zwaartepunt of de zwaarste kant, wanneer het gewicht van de inhoud van een verpakking niet over het middelpunt is verdeeld.
```

### wellbeing-at-work-code-2017 p-5537dac534d3dd69b3d043bd (context by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1)

```text
Art. X.1-1. Voor de toepassing van deze titel wordt verstaan onder :
1� nachtarbeid : alle arbeid die tussen 20 en 6 uur wordt verricht;
2� nachtarbeider : iedere werknemer die nachtarbeid verricht of iedere werknemer die nachtprestaties verricht waarin zijn arbeidsregeling voorziet, in de zin van artikel 1 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid;
3� ploegenarbeid : elke regeling van de arbeid in ploegen, waarbij werknemers na elkaar op dezelfde werkplek werken, volgens een bepaald rooster, ook bij toerbeurt en al dan niet continu, met als gevolg dat de werknemers over een bepaalde periode van dagen of weken op verschillende tijden moeten werken;
4� werknemer in ploegendienst: iedere werknemer die volgens een dienstrooster in ploegenarbeid werkt.
```

### wellbeing-at-work-code-2017 p-b01f47a96e0ad132888118b4 (cited by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-2-. � 1. Onverminderd de toepassing van artikel I.2-6, verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen, en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid.
� 2. Om de prestaties te achterhalen die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengen moet de werkgever in zijn risicoanalyse volgende punten vaststellen, nader bepalen en evalueren :
1� de oorzaken en de graad van de verminderde waakzaamheid van de werknemer, die reeds zelf is verminderd omwille van de biologische desactivering tijdens de nacht;
2� de oorzaken en graad van de verhoging van de biologische activering, veroorzaakt door de nachtprestatie die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt.
Een indicatieve lijst van de onder 1� en 2� bedoelde prestaties is opgenomen in bijlage X.1-1.
```

### wellbeing-at-work-code-2017 p-ff689fac8d1002b20e3392ab (cited by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-3. � 1. Als uit de resultaten van de in artikel X.1-2 bedoelde risicoanalyse blijkt dat een bepaalde nachtprestatie bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt, moet de werkgever maatregelen nemen door waarborgen in te bouwen, zoals:
1� zorgen voor een gezondheidstoezicht dat specifiek is afgestemd op de bijzondere risico's en op de lichamelijke of geestelijke spanningen bedoeld in artikel X.1-2, � 2;
2� aanpassen van de werkposten op basis van ergonomische criteria;
3� de risico's inherent aan alle nacht- en ploegenarbeid in overweging nemende, de bijzondere risico's en de lichamelijke of geestelijke spanningen zo veel mogelijk beperken, rekening houdend met de toevoeging van die risico's en de samenvoeging van hun effecten.
� 2. De door de werkgever te nemen maatregelen zoals bepaald in � 1 worden vooraf ter advies voorgelegd aan het Comit� en maken integraal deel uit van het globaal preventieplan, zoals bedoeld in artikel I.2-8.
```

### wellbeing-at-work-code-2017 p-2c17d9be33ca30fd722732be (context by lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-4. De nachtarbeiders of de werknemers in ploegendienst zijn werknemers die een activiteit met welbepaald risico uitoefenen zoals bepaald in artikel I.4-1, � 2, 3�.
```

### wellbeing-at-work-code-2017 p-4e7c387f5baf555b3ceff307 (context by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-5.� 1. De werkgever onderwerpt de nachtarbeiders en de werknemers in ploegendienst aan een voorafgaande gezondheidsbeoordeling, zoals bedoeld in artikel I.4-25, alvorens zij voor nacht- of ploegenarbeid worden ingezet, waarbij hij nagaat of de individuele eigenschappen van de werknemer verenigbaar zijn met alle risico's waarmee nachtarbeid of ploegenarbeid gepaard gaat.
� 2. De nachtarbeiders en de werknemers in ploegendienst bij wie de in artikel X.1-2 bedoelde risicoanalyse geen andere risico's heeft aangetoond dan die waarmee nachtarbeid of ploegenarbeid gepaard gaat, worden [1 ...]1, aan een periodieke gezondheidsbeoordeling onderworpen, overeenkomstig de bepalingen van artikel I.4-29.
[1 ...]1
� 3. Wanneer de in artikel X.1-2 bedoelde risicoanalyse bijzondere risico's of lichamelijke of geestelijke spanningen heeft aangetoond, zoals bedoeld in artikel X.1-2, � 2, wordt de periodieke gezondheidsbeoordeling [1 ...]1 met gerichte onderzoeken aangevuld.
Die gerichte onderzoeken bestaan in de opsporing van de vroegtijdige en omkeerbare effecten van de met nacht- en ploegenarbeid gepaard gaande schade zoals slaapstoornissen, neuropsychologische stoornissen, gastro-intestinale aandoeningen, cardiovasculaire aandoeningen en fysieke vermoeidheid.
----------
(1)<KB 2019-05-14/07, art. 20, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-588799bebcab0eb6f45cbffd (cited by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-6. De werkgever moet er via gepaste organisatorische maatregelen voor zorgen dat de interne of externe dienst in voldoende mate beschikbaar zijn voor de nachtarbeiders en de werknemers in ploegendienst om die werknemers een graad van bescherming van hun gezondheid te garanderen die is afgestemd op de aard van hun werk en gelijkwaardig is aan die van de andere werknemers.
Hij moet eveneens de nodige maatregelen nemen om die werknemers de passende eerste hulpverlening te verschaffen.
```

### wellbeing-at-work-code-2017 p-e3834f1f5f8ceafa92884b1c (context by lk-12876869-2618-4a65-aa22-7713c85a11f2)

```text
Art. X.1-7. De werkgever zorgt ervoor dat aan de nachtarbeider en de werknemer in ploegendienst informatie wordt verstrekt over :
1� de risico's waarmee nacht- of ploegenarbeid gepaard gaat, en over de bijzondere risico's of lichamelijke of geestelijke spanningen, bedoeld in artikel X.1-2, � 2;
2� de maatregelen genomen bij toepassing van artikel X.1-3;
3� de wijze waarop de beschikbaarheid van de interne of externe dienst alsook de verstrekking van de eerste hulp wordt georganiseerd.
TITEL 2. - UITZENDARBEID
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-9f40e9dfdd82da0f12255ee2 (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-10. Indien de kandidaat-stagiair in de onderwijsinstelling een activiteit uitvoert die gelijkaardig is aan de arbeid die hij zal uitvoeren bij de werkgever, is de onderwijsinstelling belast met de volgende opdrachten :
1� zij voert de risicoanalyse bedoeld in artikel X.3-3 uit voor de activiteiten verricht in de onderwijsinstelling;
2� zij stelt in toepassing van artikel X.3-3 de preventiemaatregelen vast die van toepassing zijn in de onderwijsinstelling;
3� zij stelt de werkgever in kennis van de resultaten van de risicoanalyse en van de toe te passen preventiemaatregelen.
Wanneer de kandidaat-stagiairs gelijkaardige activiteiten verrichten als de werknemers van de onderwijsinstelling en voor zover er voor deze werknemers een risicoanalyse werd uitgevoerd overeenkomstig artikel I.2-6, blijft de in het eerste lid, 1� bedoelde risicoanalyse beperkt tot een aanvulling van deze risicoanalyse met de gegevens die in toepassing van artikel X.3-3 specifiek zijn voor de jongeren op het werk.
In dat geval worden de preventiemaatregelen die vastgesteld werden voor de werknemers van de onderwijsinstelling aangevuld met de preventiemaatregelen die specifiek zijn voor de jongeren op het werk, om te beantwoorden aan de verplichting bedoeld in het eerste lid, 2�.
Voor het uitoefenen van de in het eerste lid bedoelde verplichtingen doet de onderwijsinstelling een beroep op de interne of externe dienst van de onderwijsinstelling.
```

### wellbeing-at-work-code-2017 p-8d78495c948fabac909e9874 (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6)

```text
Art. X.4-11.Indien uit de resultaten van de risicoanalyse bedoeld in artikel X.4-10 blijkt dat de kandidaat-stagiair moet onderworpen worden aan een type van gezondheidstoezicht of aan inentingen, laat de onderwijsinstelling de voorafgaande gezondheidsbeoordeling of de inentingen uitvoeren door de [1 preventieadviseur-arbeidsarts]1 van het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst waarop zij een beroep doet.
In dat geval bezorgt de onderwijsinstelling aan de werkgever een afschrift van het formulier voor de gezondheidsbeoordeling.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-28a852f03fde3fb452b13e4d (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6)

```text
Art. X.4-12. De bepalingen van dit hoofdstuk treden in werking op de datum bepaald door de Koning.
TITEL 5. - MOEDERSCHAPSBESCHERMING
```

### wellbeing-at-work-code-2017 p-19c4a649fecb531e4f72e8ba (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-9. De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs.
Het aantal stagiairs dat in aanmerking moet genomen worden voor de berekening van de bijdrage in het eerste lid stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn, bedoeld in artikel I.4-5, � 1, 2�.
De bijdrage bedoeld in het eerste lid wordt ge�ndexeerd, overeenkomstig de bepalingen van artikel II.3-20.
HOOFDSTUK IV. - Voorwaarden waaronder de onderwijsinstelling belast kan worden met de verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-ae2f42e3cec8ab8e80a74f71 (context by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6)

```text
Art. X.5-1. De bepalingen van deze titel zijn van toepassing op de werkgevers en de werkneemsters bedoeld in artikel 1 van de arbeidswet van 16 maart 1971.
Zij zijn inzonderheid van toepassing op de in het eerste lid bedoelde werkneemsters tijdens de zwangerschap, na de bevalling en tijdens de borstvoeding.
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (context by lk-a1f126e9-79ea-44f1-a16f-e4ea36ab2ff6, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-f3e254fba98cf7a5d521d06f (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-8. Vooraleer de stagiair te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling van deze dienst en na advies van het Comit�, de nodige maatregelen inzake onthaal en begeleiding van de stagiairs, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om ervoor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
HOOFDSTUK III. - Specifieke tariefregeling
```

### wellbeing-at-work-code-2017 p-06fad1d9b98f1f8943e2126a (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. II.3-20. De forfaitaire minimumbijdragen worden gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig de beginselen bepaald door de artikelen 2, 4, 5 en 6, 1� van de wet van 1 maart 1977 houdende inrichting van een stelsel waarbij sommige uitgaven in de overheidssector aan het indexcijfer van de consumptieprijzen van het Rijk worden gekoppeld.
```

### wellbeing-at-work-code-2017 p-ed3a2f92096baed1c8e8220e (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Artikel 4 van dezelfde wet, aangevuld met artikel 18, � 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van het concurrentievermogen, voorziet dat enkel de gezuiverde gezondheidsindex in aanmerking mag worden genomen voor de sociale prestaties.
De basisspilindex bedraagt 101,02.
De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex.
```

### wellbeing-at-work-code-2017 p-cdebd53359d222a75ba26592 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. II.3-21.De werkgever stelt de externe dienst schriftelijk in gebreke indien deze dienst de prestaties bedoeld in artikel II.3-16 niet heeft uitgevoerd. Indien de externe dienst kennelijk in gebreke blijft om zijn prestaties alsnog uit te voeren, is de werkgever de forfaitaire minimumbijdrage bedoeld in artikel II.3-15 niet verschuldigd.
Een afschrift van de ingebrekestelling wordt voorgelegd aan het adviescomit� bedoeld in artikel II.3-22, volgens de modaliteiten bepaald in het [1 kwaliteitssysteem]1 van de externe dienst.
----------
(1)<KB 2024-05-12/20, art. 56, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - De organisatie van de externe dienst
```

### wellbeing-at-work-code-2017 p-b22f32fe7feb1573585ff89a (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-5. Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document dat informatie bevat betreffende :
1� de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;
2� alle toe te passen preventiemaatregelen;
3� de aard van het risico dat een specifiek gezondheidstoezicht vereist;
4� de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;
5� in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen.
Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-358d534f264d2e6bf245f868 (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-6.� 1. Wanneer uit de risicoanalyse blijkt dat de stagiair wordt tewerkgesteld aan een activiteit waarvoor een type van gezondheidstoezicht van toepassing is, zorgt de werkgever ervoor dat dit type van gezondheidstoezicht wordt uitgevoerd.
Bovendien onderwerpt hij de stagiair, in voorkomend geval, aan de inentingen of aan de dosimetrische controle, indien de stagiair, rekening houdend met het verbod bedoeld in artikel X.3-8, wordt blootgesteld aan ioniserende stralingen.
Elk type van gezondheidstoezicht wordt uitgevoerd door het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever.
� 2. In afwijking van � 1, derde lid, kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de [1 preventieadviseur-arbeidsarts]1 van de interne of externe dienst van de onderwijsinstelling.
Een exemplaar van het formulier voor de gezondheidsbeoordeling afgeleverd door deze [1 preventieadviseur-arbeidsarts]1, wordt aan de onderwijsinstelling bezorgd.
De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-95b2f096b9bad2d70f6c0a5b (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-7.� 1. De eerste werkgever bij wie de stagiair wordt tewerkgesteld voor zijn allereerste stage, zorgt ervoor dat de stagiair waarop een type van gezondheidstoezicht van toepassing is, de voorafgaande gezondheidsbeoordeling ondergaat, voordat hij hem belast met de arbeid.
Bij elke opeenvolgende stage wordt de voorafgaande gezondheidsbeoordeling enkel herhaald, indien de stagiair wordt blootgesteld aan een nieuw risico waarvoor er nog geen gezondheidsbeoordeling is gebeurd.
Indien een stage een duurtijd heeft van meer dan zes maanden en indien de stagiair tijdens deze stage wordt blootgesteld aan de risico's die voorkomen in bijlage X.3-1, kan de [1 preventieadviseur-arbeidsarts]1 beslissen dat de voorafgaande gezondheidsbeoordeling wordt aangevuld met een periodieke gezondheidsbeoordeling.
Het bewijs dat de stagiair werd onderworpen aan de voorafgaande gezondheidsbeoordeling en, in voorkomend geval, aan een periodieke gezondheidsbeoordeling wordt geleverd door het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, dat de stagiair ter beschikking moet houden van elke nieuwe werkgever bij wie hij nadien zal worden tewerkgesteld.
� 2. De voorafgaande gezondheidsbeoordeling, bedoeld in � 1, eerste lid, is niet verplicht wanneer een stagiair :
1� ofwel jonger is dan 18 jaar en uit de resultaten van de risicoanalyse is gebleken dat elk type van gezondheidstoezicht overbodig is;
2� ofwel een activiteit verricht die er hoofdzakelijk in bestaat met een beeldscherm te werken.
De in het eerste lid bedoelde vrijstelling is enkel mogelijk wanneer de stagiair bedoeld in het eerste lid, 1� of 2�, beschikt over een attest dat bewijst dat hij minder dan vijf jaar geleden werd onderworpen aan het medisch schooltoezicht, in het kader van de van kracht zijnde onderwijsreglementering.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

