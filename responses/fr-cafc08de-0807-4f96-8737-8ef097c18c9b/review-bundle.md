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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109

- inputSha256: `358b6b2ba74932cb97e31b4fdaa75b6c48a56bbabac0566cbe09e56a75174f7f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-141a9705f394f7afb09aaf45 (context), wellbeing-at-work-code-2017/p-859d69ca649acc50257abb0c (cited), wellbeing-at-work-code-2017/p-c10238ebbe50b3d77a2d592c (context), wellbeing-at-work-code-2017/p-d70f5c9d11185ed71d61ddcd (context), wellbeing-at-work-code-2017/p-50f132e517411d13cc3f2d94 (cited), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (context), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (cited), wellbeing-at-work-code-2017/p-aea4887fe9eb822efa3d7e31 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109","kind":"deadline","title":"As long as workers keep doing work that requires compulsory tetanus vaccination, even partly or intermittently, they must have periodic tetanus boosters, each given ten years after the basic vaccination or the previous booster (Code art. VII.1-67)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-859d69ca649acc50257abb0c","quote":"Zolang zij, zelfs maar gedeeltelijk of met tussenpozen, werkzaamheden blijven verrichten die een verplichte inenting tegen tetanus vergen, moeten de werknemers periodiek rappelinentingen ondergaan."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-859d69ca649acc50257abb0c","quote":"Deze moeten tien jaar na de basis- of de vorige rappelinenting worden toegediend."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50f132e517411d13cc3f2d94","quote":"In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50f132e517411d13cc3f2d94","quote":"De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-078125df03800fbb177ac49e","quote":"Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-078125df03800fbb177ac49e","quote":"De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Workers who keep doing work that requires compulsory tetanus vaccination.","evidenceIds":["e1"]},"action":{"text":"Undergo periodic tetanus boosters.","evidenceIds":["e1"]},"conditions":[{"text":"Work requiring compulsory tetanus vaccination is the work listed in annex VII.1-6 for the undertakings listed there, and work in undertakings where the risk analysis shows a chance of exposure to Clostridium tetani (art. VII.1-65).","evidenceIds":["e3","e4"]},{"text":"Applies while the work continues, even partly or intermittently.","evidenceIds":["e1"]},{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. VII.1-61 (chapter XII, section 1, general provisions on vaccinations, which precede the tetanus subsection): a worker who is advised against a vaccination may, for as long as that temporary contra-indication lasts, do or keep doing the work without undergoing the booster; the vaccinating doctor must call the worker back in due time to give the desired immunity as soon as possible.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Each booster is given ten years after the basic vaccination or the previous booster.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Which workers need tetanus vaccination is set by art. VII.1-65 through annex VII.1-6, which is an image not extracted in the archived text, and by the risk analysis (chance of exposure to Clostridium tetani); which construction work is concerned was not verified.","Art. VII.1-65 also lets a worker prove sufficient immunity by a medical certificate instead of being vaccinated; art. VII.1-66 lets the vaccinating doctor decide whether a basic vaccination or a booster is needed and requires the first injection at the latest fourteen days after the worker starts the work, save contra-indication. Neither is stated as a separate record.","Art. VII.1-55 (chapter XII, section 1) separately forbids employers to employ or keep at work workers subject to compulsory vaccination who hold no valid vaccination card of art. VII.1-63 (passage p-6f8433e7545c1b70020c1128); that employer prohibition is not stated in this record.","For Flie: no medical data; at most an office-entered reminder date if a company asks, after a privacy review.","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-67 only from the archived text.","LR5 improvement 2026-12-16 (run-lr5-opus-w13-874b-fix): added the temporary contra-indication exception of art. VII.1-61 and named the employer prohibition of art. VII.1-55 as context, after a blind final review (run-lr5-opus-w13-874b-fb) found the exceptions array empty.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e1","e2"],"note":"Atomic successor: art. VII.1-67 (ten-year booster while the work continues)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VII.1-67, Art. VII.1-65, Art. VII.1-1, Art. VII.1-61."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23f17391-9753-4f84-b299-dcb9abe06448

- inputSha256: `930d544cd00a41715d580b2e14669698876ba11fc96966cd5bc4a063db081eb7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b86184b8f8d5e1edc8249485 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (cited), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (context), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (cited), wellbeing-at-work-code-2017/p-fff5aa897918b53ab0eca300 (context), wellbeing-at-work-code-2017/p-664fcdd9241fe12fd83e120d (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (cited), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (cited), fps-asbestos-faq/p-b14af07954ba181225daf47c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23f17391-9753-4f84-b299-dcb9abe06448","kind":"obligation","title":"Codex on well-being at work art. VI.3-53: depending on the state of the asbestos, the employer applies one of three removal techniques (simple handling, glove bag, hermetically sealed zone), after asking its occupational physician and its safety prevention adviser for advice on the choice, and informs its Committee and the employer where the work is done of the chosen technique; other methods only with the approval of the head of the TWW directorate under arts. VI.3-61, § 2 and VI.3-73; the FAQ (guidance) adds that a 'semi-hermetic zone' is not accepted as a technique, though isolation as an extra collective prevention measure is not forbidden","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"de couveusezak-methode;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"de hermetisch afgesloten zone."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard."},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden."},{"id":"e10","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ac97b1ac5ba49c1cc99468f5","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"Employer that will carry out asbestos demolition or removal work.","evidenceIds":["e1","e4"]},"action":{"text":"Applies, depending on the state of the asbestos or asbestos-containing material, one of the techniques: simple handling, the glove-bag method or the hermetically sealed zone; asks its occupational physician and its safety prevention adviser for advice on the choice; informs its Committee and the employer where the work is done of the chosen technique, who in turn informs its own advisers and Committee (art. VI.3-53).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"FAQ (guidance): title 3 knows only these three techniques; a 'semi-hermetic zone' does not appear in it and is not accepted as a technique. Used as an additional collective prevention measure (isolation) it is not forbidden, but it may not justify unsafe work methods or refusing inspectors access to the workplace.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"Another method may be used for special constructions where setting up a hermetically sealed zone is technically not feasible, with the approval of the head of the TWW directorate (art. VI.3-61, § 2; lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18), and a derogation for a new method or procedure may be requested from that official under the conditions of art. VI.3-73 (lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0; Codex passages p-ac97b1ac5ba49c1cc99468f5 (art. VI.3-53), p-59ab263d900a790e2990faf5 (art. VI.3-61) and p-2e13fc2b194c1e38eafd1c97 (art. VI.3-73); FAQ passage p-ce2aa2877a995d2315826527.","Art. VI.3-53 sits in chapter X of title 3 (specific technical prevention measures for demolition and removal of asbestos). The cases for each technique are in art. VI.3-54 (simple handling, lk-f2229055-7513-4e82-b1b6-ce95891bd8fb), art. VI.3-55 (glove bag, lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29) and art. VI.3-61 (hermetically sealed zone, lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392); who may carry out removal is in art. VI.3-50.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: a later asbestos work-plan document type can use the three official technique names; no direct feature.","LR5 improvement 2026-12-16: new record from the split of lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0 (initial reviews run-lr5-opus-w15-9e77-a f1 and f3, run-lr5-opus-w15-9e77-b f2 and f3): the three techniques now rest on Codex art. VI.3-53, with the derogations of arts. VI.3-61, § 2 and VI.3-73; the 'semi-hermetic zone' remark is FAQ guidance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0","evidenceIds":["e8","e9"],"note":"Atomic successor: the three removal techniques (Codex art. VI.3-53), with the FAQ's 'semi-hermetic zone' remark as guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-73, Art. VI.3-53, Art. VI.3-61. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2806ae47-9e9f-4b92-9496-76f35b0217ea

- inputSha256: `27bf619307a7de415101f75a3f520c8003cb7f8509ae15c6f26d1ead885d022f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2806ae47-9e9f-4b92-9496-76f35b0217ea","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the occupational physician gives the worker concerned an adapted health assessment where the art. VIII.2-3, par. 2 survey or other instrument shows possible health problems (Codex arts. VIII.2-1 and VIII.2-5, 1°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker concerned undergoes an adapted health assessment by the occupational physician (preventieadviseur-arbeidsarts).","evidenceIds":["e9","e11"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The adapted health assessment is due where the survey or other instrument of art. VIII.2-3, par. 2 shows possible health problems; the ophthalmological trigger of art. VIII.2-5, 2° does not apply to this duty.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 1° (adapted health assessment). The special corrective device of item 2° is in lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 1° (adapted health assessment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-5, Art. VIII.1-6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-297f778d-506a-4369-bbd3-c87f4b1f0734

- inputSha256: `c33082704b0fc06d6d8d5f64666886e5d4a675688955fe5ee2f106ecc0a241c7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (context), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (cited), wellbeing-at-work-code-2017/p-16157e435ada219dd264b671 (context), wellbeing-at-work-code-2017/p-bc0c14ff4db2125512c85eed (context), wellbeing-at-work-code-2017/p-569cee8213d132de67b56346 (cited), wellbeing-at-work-code-2017/p-4286c416c1d5d3edde8a8094 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-297f778d-506a-4369-bbd3-c87f4b1f0734","kind":"obligation","title":"Codex on well-being at work arts. VI.1-49 and VI.1-52: measurements for assessing exposure to chemical agents are planned to be representative, without manipulating or optimising production levels, environmental factors or activities and with samples spread randomly over enough days to cover production cycles and seasons; if these two points cannot be met for practical reasons, it must be taken into account that the real situation may differ significantly from the result","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ccc508d59411d40ac3c8ec4","quote":"De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-569cee8213d132de67b56346","quote":"Bij het plannen van metingen dient ervoor gewaakt dat aan de metingen een goede representativiteit wordt verzekerd."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-569cee8213d132de67b56346","quote":"de productieniveaus, omgevingsfactoren en werkzaamheden niet gemanipuleerd of geoptimaliseerd worden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-569cee8213d132de67b56346","quote":"de monsternemingen willekeurig worden gespreid over een voldoende aantal dagen om rekening te houden met de fluctuaties volgens de verschillende productiecycli en seizoenen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-569cee8213d132de67b56346","quote":"Indien om praktische redenen de bepalingen van bovenvermelde twee punten niet kunnen worden nageleefd, dient er rekening mee gehouden te worden dat de re"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-569cee8213d132de67b56346","quote":"le situatie op significante wijze kan afwijken van het verkregen resultaat."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Whoever plans measurements for the assessment of exposure to chemical agents at work (the article is worded impersonally; in book VI title 1 the employer).","evidenceIds":["e1","e2"]},"action":{"text":"When planning measurements, ensure good representativeness: production levels, environmental factors and activities are not manipulated or optimised, and samples are spread randomly over a sufficient number of days to account for fluctuations across production cycles and seasons.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Measurements made in the context of assessing exposure to chemical agents at work (art. VI.1-49, which subjects them to arts. VI.1-50 to VI.1-58).","evidenceIds":["e1"]}],"exceptions":[{"text":"If, for practical reasons, the two points cannot be complied with, it must be taken into account that the real situation may differ significantly from the result obtained (art. VI.1-52, last paragraph).","evidenceIds":["e5","e6"]}],"limitations":["Split on 2026-12-12 from lk-9db82bad-aa33-483d-8429-5f8ce5d09115 (research package rq-ae302a8c337df511aeab04d3ce98a31b).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Scope: book VI title 1 applies wherever chemical agents that present risks are or may be present at the workplace or an occupational activity involving chemical agents is carried out (art. VI.1-1, passage p-47958023bd3d7e37e64a6fc3); unlike book III title 1 it does not exclude temporary or mobile construction sites.","'reële' is split around a U+FFFD in the extraction, so the last-paragraph quotation is given in two parts (e5, e6). Other measurement requirements (arts. VI.1-50, VI.1-51, VI.1-54 to VI.1-58) are not covered here; art. VI.1-51 (who takes samples, involvement of workers and the Committee, recognised laboratory in a dispute) and art. VI.1-54 (sampling data kept at least five years) are linked provisions.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db82bad-aa33-483d-8429-5f8ce5d09115","evidenceIds":["e1"],"note":"Atomic successor: measurement representativeness under art. VI.1-52, with its practical-reasons derogation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-49, Art. VI.1-52."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b

- inputSha256: `841058f37790482263f5ff34f9be4d32f30376ee489d1a2ea1f8e5568db50148`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-3a1e445ac1daddc86f5cf5c6 (context), wellbeing-at-work-code-2017/p-1617612649d4c1d911680f91 (cited), wellbeing-at-work-code-2017/p-44eaf19339b2822e6b3f6a27 (context), wellbeing-at-work-code-2017/p-0b2b9e6c44b5df1da858196e (context), wellbeing-at-work-code-2017/p-076db34b10e8c097ef805278 (cited), wellbeing-at-work-code-2017/p-dd6fe646ac7e3baeccbf39c2 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b","kind":"obligation","title":"Codex on well-being at work art. VI.1-25: the employer provides emergency showers, eye-wash stations, neutralising agents and absorbents as needed to limit the effects of an unintended release of chemical agents, and released products and clean-up materials are removed from the workplace as soon as possible so they endanger neither people nor the environment","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1617612649d4c1d911680f91","quote":"De werkgever voorziet in het nodige, zoals nooddouches, oogspoelfonteinen, neutraliseringsmiddelen en adsorbentia"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1617612649d4c1d911680f91","quote":"dienen zo snel mogelijk van de arbeidsplaatsen te worden verwijderd"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"slechts een gering risico voor"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"zijn de maatregelen, opgesomd in de hoofdstukken IV, V en IX van deze titel niet van toepassing."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer with hazardous chemical agents (subject to the slight-risk exception of art. VI.1-14).","evidenceIds":["e1"]},"action":{"text":"Provide emergency showers, eye-wash, neutralisers and absorbents as needed; remove spills and clean-up materials as soon as possible.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Under art. VI.1-14 the measures of chapters IV, V and IX of the title do not apply where the risk analysis shows that, given the quantities of the agent present, there is only a slight risk and the measures of arts. VI.1-11 and VI.1-12 are sufficient; this article is in chapter V (accidents, incidents and emergencies, which holds art. VI.1-25).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-1617612649d4c1d911680f91.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VI.1-14 may disapply chapter V for slight risks.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.1-14, Art. VI.1-25. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ad3be53-a61f-4bc4-802d-704827eb38d3

- inputSha256: `b316bb3c10a96145cc3fd334cebca1a8f6d206ecd006ca01be5ba378cc952477`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-d3daaf80c2ad935e4bc24e58 (context), wellbeing-at-work-code-2017/p-d10af1365064075f10b739fa (cited), wellbeing-at-work-code-2017/p-8f32f9af6e007a9277d34506 (cited), wellbeing-at-work-code-2017/p-0b2b9e6c44b5df1da858196e (context), wellbeing-at-work-code-2017/p-076db34b10e8c097ef805278 (cited), wellbeing-at-work-code-2017/p-dd6fe646ac7e3baeccbf39c2 (context), wellbeing-at-work-code-2017/p-125b8221103a463db0ed2b7f (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3","kind":"obligation","title":"The employer places workers exposed to hazardous chemical agents under appropriate health surveillance, which may include biomonitoring; it is not required where the risk analysis made with the occupational physician and submitted for the Committee's prior advice shows it is useless, but it is mandatory where annex VI.1-2 sets a binding biological limit value, and workers are told before being assigned the task; the art. VI.1-14 slight-risk exception disapplies chapter IX (Code arts. VI.1-37 and VI.1-14)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"De werkgever neemt de nodige maatregelen om de werknemers die blootgesteld worden aan gevaarlijke chemische agentia"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"te onderwerpen aan een passend gezondheidstoezicht."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"Dit passend gezondheidstoezicht kan biomonitoring en aanverwante vereisten omvatten."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"die werd uitgevoerd in samenwerking met de [1 preventieadviseur-arbeidsarts]1 en die werd voorgelegd aan het voorafgaand advies van het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"blijkt dat dit zonder enig nut is."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"Wanneer een bindende biologische grenswaarde is vastgesteld zoals bepaald in bijlage VI.1-2, is het gezondheidstoezicht verplicht voor het werken met het betrokken chemisch agens, overeenkomstig de in diezelfde bijlage bepaalde procedures."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"Werknemers moeten van die verplichting op de hoogte worden gebracht, alvorens hun de taak wordt opgedragen die een risico op blootstelling aan het vermelde gevaarlijke chemisch agens inhoudt."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"slechts een gering risico voor"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"zijn de maatregelen, opgesomd in de hoofdstukken IV, V en IX van deze titel niet van toepassing."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f32f9af6e007a9277d34506","quote":"Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"(2)<KB 2023-11-16/13, art. 6, 026; Inwerkingtreding : 14-12-2023>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"<KB 2023-11-16/13, art. 6, 026; Inwerkingtreding : 14-12-2023>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers exposed to hazardous chemical agents.","evidenceIds":["e1"]},"action":{"text":"Take the necessary measures to place exposed workers under appropriate health surveillance, which may include biomonitoring and related requirements; the surveillance is carried out under book I title 4 (art. VI.1-38).","evidenceIds":["e1","e2","e3","e10"]},"conditions":[{"text":"Scope: title VI.1 applies where chemical agents presenting risks are or may be present at the workplace or a professional activity involves chemical agents (art. VI.1-1).","evidenceIds":["e11"]},{"text":"Mandatory for work with the agent concerned, under the procedures of annex VI.1-2, where that annex sets a binding biological limit value.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not required where the results of the risk analysis, made in cooperation with the occupational physician and submitted for the Committee's prior advice, show it would be useless.","evidenceIds":["e4","e5"]},{"text":"Art. VI.1-14: where the risk analysis shows that, given the quantities present, there is only a slight risk and the measures of arts. VI.1-11 and VI.1-12 suffice, the measures of chapters IV, V and IX (health surveillance, which holds art. VI.1-37) do not apply.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Workers are informed of the obligation before they are assigned the task with a risk of exposure to the agent.","evidenceIds":["e7"]},{"text":"The biomonitoring sentence was inserted by the royal decree of 16 November 2023, in force 14 December 2023.","evidenceIds":["e12"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Annex VI.1-2 was not read for this record. How the slight-risk exception of art. VI.1-14 relates to the surveillance that the third paragraph makes mandatory where a binding biological limit value exists is not settled by these passages.","Where surveillance shows a disease linked to exposure or an exceeded binding biological limit value, the physician informs the worker (art. VI.1-42, separate successor record) and the employer must take the measures of art. VI.1-43 (review of risk analysis and measures, continued surveillance, re-examination of similarly exposed workers); no record states art. VI.1-43 yet.","LR5 improvement 2026-12-16: split from lk-1d8c296b-7d98-4806-acca-83585eed0e1b, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found folded the occupational physician's duty of art. VI.1-42 into the employer's surveillance duty of art. VI.1-37 as a condition; this record states art. VI.1-37 with the art. VI.1-14 exception from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d8c296b-7d98-4806-acca-83585eed0e1b","evidenceIds":["e1","e2"],"note":"Atomic successor: art. VI.1-37 (employer's health surveillance duty) with the art. VI.1-14 slight-risk exception."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.1-14, Art. VI.1-37, Art. VI.1-38, Art. VI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2dc94770-8b07-43a6-ae27-e8f03239941e

- inputSha256: `4aa36ed000df3fa10099cd298a245d3e93e7a40c10c56f2b4566e73b3e9ca6e2`
- dependencyDigests: `{"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1": "5171a3407c4f2724fac8329a7a87184563e7bca65d3288eed6fd0e0bc55d016c"}`
- passages: wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dc94770-8b07-43a6-ae27-e8f03239941e","kind":"prohibition","title":"Asbestos demolition and removal (Codex art. VI.3-50): demolition and removal of asbestos or asbestos-containing material may be carried out only by undertakings recognised under book VI title 4; since 22 December 2025 simple operations within art. VI.3-54 may also be carried out by undertakings on the list of art. VI.4-23 and by employers that do such work only in their own undertaking under art. VI.4-20, second paragraph (meeting the conditions, notifying the HUA directorate, never for third parties)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"onder de aldaar vermelde voorwaarden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Any undertaking that carries out demolition or removal of asbestos or asbestos-containing material, including a construction company that would remove asbestos itself.","evidenceIds":["e1"]},"action":{"text":"Does not carry out asbestos demolition or removal work unless it is recognised under book VI title 4 of the Codex.","evidenceIds":["e1"]},"exceptions":[{"text":"Simple operations (removal methods that may be used only in the cases of annex VI.3-2, A, art. VI.3-54) may also be carried out by undertakings on the list of art. VI.4-23, and by employers that carry out such work only in their own undertaking (art. VI.4-20, second paragraph), under the conditions stated there: they meet the conditions of section 2 and notify the HUA directorate, may not carry out such work for third parties and are not put on the list.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"The simple-operations derogation (second paragraph) was inserted by the royal decree of 19 December 2025, in force on 22 December 2025 according to the Justel amendment note (an annotation).","evidenceIds":["e4"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Split in LR5 from lk-cb91a56d-c94c-49b7-8435-434980794716; passages: p-16f8037e5e50330c83281713 (art. VI.3-50), p-72e97cdb7fbaa679f6b0c058 (art. VI.4-20), p-775d59d5ebdc98a4f22612b5 (art. VI.3-54).","Annex VI.3-2 (the cases and measures for simple operations) was not read. The conditions of arts. VI.4-21 and VI.4-22 for listed companies are recorded in lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1. Record lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09 states the same restriction from the amending royal decree and the Welfare Act art. 6bis (which speaks of works 'in which significant quantities of asbestos can be released'); it is a possible duplicate or companion and was not merged here (not assigned). The P1-059 FAQ propositions (guidance) describe a simple-handling regime from before this reform and may be outdated; not resolved here.","Not triggered: work that is not demolition or removal of asbestos (for example repair or maintenance under chapter IX of title 3, arts. VI.3-41 to VI.3-49). Flie must not present any staffing or work-order field as proof of recognition or listing.","LR5 improvement 2026-12-15 (run-lr5-opus-w5-6966-imp): split from the compound record lk-cb91a56d-c94c-49b7-8435-434980794716, which two blind Opus initial reviews (run-lr5-opus-w5-6966-a and -b, package lp-69667dde4af361e4767cb279) found joined the restriction on who may carry out asbestos demolition or removal (art. VI.3-50) and the employer's work-plan duty (art. VI.3-51), with different actors, triggers and amending decrees (ATOMICITY, MAJOR). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cb91a56d-c94c-49b7-8435-434980794716","evidenceIds":["e1"],"note":"Atomic successor: the restriction of art. VI.3-50 on who may carry out asbestos demolition or removal, with its simple-operations derogation."},{"type":"DEPENDS_ON","target":"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1","evidenceIds":["e2","e3","e5"],"note":"The derogation applies 'onder de aldaar vermelde voorwaarden' of art. VI.4-20 (and the conditions of art. VI.4-21), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-50, Art. VI.4-20, Art. VI.3-54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3541f087-b0df-4427-9c9e-23ee344c0a9c

- inputSha256: `a5fc11117f25f4a081a3d06f9011d866019f6e394565895891178e444cb6271b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3541f087-b0df-4427-9c9e-23ee344c0a9c","kind":"obligation","title":"Codex on well-being at work art. VI.3-38 §§ 1-2: in all work exposing workers to asbestos, exposure is kept to a minimum and as low as technically possible below the limit value: the occupational physician and safety adviser are informed before the work, as few workers as possible are exposed, processes avoid releasing dust (suppression, extraction at source, settling), only hand tools and low-speed tools producing coarse dust or chips are used, premises and equipment are cleaned, asbestos and waste are packed in closed, labelled packaging, workers are decontaminated and enclosed spaces get adequate protection; waste procedures are set before the work, asbestos waste is kept apart from other construction and demolition waste, removed as soon as possible and treated under regional rules","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"de afzuiging van asbeststof bij de bron;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"de werknemers ondergaan een passende ontsmettingsprocedure;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"stelt de werkgever de procedures vast om het afval te verwijderen."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Every employer whose workers are exposed to asbestos in their work.","evidenceIds":["e1"]},"action":{"text":"Keep exposure as low as technically possible below the limit value; minimise exposed workers; prevent dust release (for example by extraction at source); use only hand or low-speed tools; pack asbestos in closed, resistant packaging; decontaminate workers; keep asbestos waste apart and remove it as soon as possible for treatment under regional rules.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"Before the works: inform the occupational physician and the safety adviser, and set waste removal procedures.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-9bc0a7bc684cb62744262ee8.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The opening sentence of § 1 and points b), c), g) and h) as replaced by the royal decree of 19 December 2025 (in force 22 December 2025). Regional waste rules (REG-c7c04735 for Brussels and others) are separate.","For Flie: a work-order checklist for asbestos waste (separate container, removal date) is possible; Flie cannot certify waste handling.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36876e6e-132d-41ac-887d-795a2d5c9c04

- inputSha256: `7056ae22d83b131354c9be7f53d96e926c1738a68ac18ee5792628b6a0ccc2d4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-59dfc82d5fbbaab6cd74bbd5 (cited), wellbeing-at-work-code-2017/p-fc01a420ea9825a64b2e4b67 (cited), wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (context), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (context), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (cited), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36876e6e-132d-41ac-887d-795a2d5c9c04","kind":"obligation","title":"Codex on well-being at work art. VIII.3-2: an employer whose workers may handle loads manually carries out a risk analysis taking into account the listed load factors (too heavy or large, awkward, unstable, far from the trunk), physical effort, task demands (too frequent or long, insufficient rest, long distances, imposed pace), workplace conditions (lack of space, uneven or slippery floors, height differences, unstable ground, unsuitable climate) and individual factors (physical unsuitability, unsuitable clothing or shoes, insufficient knowledge or training)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"is er toe gehouden een risicoanalyse uit te voeren waarbij rekening gehouden wordt met de factoren vermeld in het tweede lid."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"te zwaar of te groot is;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"er zijn onvoldoende rust- of recuperatie-perioden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fc01a420ea9825a64b2e4b67","quote":"de bodem oneffen is, en dus een risico oplevert voor struikelen, of glad is"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fc01a420ea9825a64b2e4b67","quote":"onvoldoende of onaangepaste kennis of opleiding."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59dfc82d5fbbaab6cd74bbd5","quote":"De werkgever wiens werknemers kunnen belast worden met het manueel hanteren van lasten"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers whose workers may handle loads manually.","evidenceIds":["e7"]},"action":{"text":"Carry out a risk analysis taking into account the load, physical-effort, task, workplace and individual risk factors listed in art. VIII.3-2, second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The employer establishes the risk analysis and the prevention measures of arts. VIII.3-2 to VIII.3-4 after obtaining the advice of the competent prevention adviser, the prevention adviser-occupational physician and the Committee (art. VIII.3-5; the quote stops before the bracketed amendment marker, the rest of the sentence is read in the archived text).","evidenceIds":["e8"]}],"limitations":["Split on 2026-12-12 from lk-4430b8ac-d39c-4b97-ba5a-d560736d9621 (see relationships); evidence e1-e5 and e7 are that record's quotations of art. VIII.3-2.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","No weight limit is set in this article. Art. VIII.3-3 (avoiding manual handling) is in lk-4da83996-4e8e-426b-9159-a7641f8ed458; art. VIII.3-4 (measures that take this risk analysis into account where handling cannot be avoided) and art. VIII.3-7 (training and information, including on the individual factors of art. VIII.3-2, second paragraph, 5) are in lk-632bb23c-4f0c-40b1-a856-c496d55331f0.","LR5 improvement 2026-12-12: created as the atomic successor for the art. VIII.3-2 risk analysis after an independent review found the original joined it with the separate art. VIII.3-3 duty; the art. VIII.3-5 advice requirement added from the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4430b8ac-d39c-4b97-ba5a-d560736d9621","evidenceIds":["e1"],"note":"Atomic successor: the art. VIII.3-2 risk analysis, separated from the art. VIII.3-3 duty to avoid manual handling."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.3-5, Art. VIII.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-373704db-3059-4230-9b17-ad260c24f241

- inputSha256: `27446326b436c3d72ea024b9e7cbaf0e0d93834a7f17000f2cbee71ad56ef141`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fb78cd6c8d3c1521327196c7 (context), wellbeing-at-work-code-2017/p-c9e00b63d3e5114f3a9ac643 (cited), wellbeing-at-work-code-2017/p-851c9b6bedeeb32014a658dc (cited), wellbeing-at-work-code-2017/p-b80729a7a7deca2a6847ffdf (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-373704db-3059-4230-9b17-ad260c24f241","kind":"prohibition","title":"Codex arts. VI.1-44 and VI.1-45: the employer keeps exposure to chemical agents as low as possible and may never exceed the annex VI.1-1 limit values, which are set against an 8-hour reference period unless otherwise provided (the working time if shorter; 15 minutes for short-term values; other periods stated in annex VI.1-1); where a short-term value exists, exposure above the 8-hour value may occur at most four times a day for at most 15 minutes each, at least 60 minutes apart","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c9e00b63d3e5114f3a9ac643","quote":"De werkgever is ertoe gehouden de blootstelling zo laag mogelijk te houden. In elk geval is het verboden de grenswaarden opgenomen in bijlage VI.1-1 te overschrijden."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"Deze bedraagt 8 uur tenzij anders is bepaald. Als de arbeidsduur minder dan acht uur bedraagt, wordt dit de referentieperiode."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"een referentieperiode van 15 minuten worden vastgesteld"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"mogen blootstellingen boven de getalwaarde van de over acht uur gemeten grenswaarde slechts viermaal per dag voorkomen, telkens gedurende een periode van maximaal vijftien minuten. Tussen deze perioden met verhoogde blootstelling moeten minstens zestig minuten verlopen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-851c9b6bedeeb32014a658dc","quote":"Voor sommige agentia kunnen grenswaarden worden vastgesteld met een referentieperiode waarvan de duur verschilt van de hierboven vermelde. Deze referentieperiodes zijn dan expliciet vermeld in bijlage VI.1-1. Voor controlemetingen wordt in dat geval verwezen naar de over die referentieperiode gewogen concentratie."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer where chemical agents are or may be present at the workplace, or a professional activity involving chemical agents is carried out (art. VI.1-1).","evidenceIds":["e1","e6"]},"action":{"text":"Keeps exposure as low as possible and never exceeds the limit values in annex VI.1-1.","evidenceIds":["e1"]},"quantities":[{"text":"Reference period 8 hours unless otherwise provided; the working time if it is shorter than eight hours.","evidenceIds":["e2"]},{"text":"For certain agents a 15-minute reference period may be set for short-term exposure (a 'short-term value').","evidenceIds":["e3"]},{"text":"For some agents annex VI.1-1 states another reference period explicitly; control measurements then use the concentration weighted over that period.","evidenceIds":["e5"]},{"text":"Where a short-term value is set: exposure above the numerical 8-hour value at most four times a day, each at most 15 minutes, with at least 60 minutes between those periods.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-5ba42313-c882-45d9-a30d-e08919326b9a; passages: p-47958023bd3d7e37e64a6fc3, p-851c9b6bedeeb32014a658dc, p-c9e00b63d3e5114f3a9ac643.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Annex VI.1-1 (the values and any agent-specific reference periods) was not read.","Title-wide scope read in the archived text: art. VI.1-2 (the title is without prejudice to radiation-protection rules for chemical agents) and art. VI.1-3 (the title applies to carcinogenic, mutagenic, reprotoxic and endocrine-disrupting agents without prejudice to stricter or more specific provisions of book VI title 2).","The occupational physician's proposal for an adapted limit value for abnormal exposure patterns (art. VI.1-45, last paragraph) is the separate record lk-6f0beb7c-74eb-45e3-b3ff-1e782cb8da7b.","For Flie: Flie should not compute exposure; no executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-5ba42313-c882-45d9-a30d-e08919326b9a, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the employer's limit-value prohibition with the reference-period rules that define how the values are measured. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ba42313-c882-45d9-a30d-e08919326b9a","evidenceIds":["e1"],"note":"Atomic successor: the employer's duty under art. VI.1-44 with the art. VI.1-45 reference periods."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-44, Art. VI.1-45, Art. VI.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff

- inputSha256: `d4993b6dc992931b16610f38512e05d583a5b0391fa2f2af74bc82cb6a0abbe5`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-f3e254fba98cf7a5d521d06f (context), wellbeing-at-work-code-2017/p-19c4a649fecb531e4f72e8ba (cited), wellbeing-at-work-code-2017/p-9f40e9dfdd82da0f12255ee2 (context), wellbeing-at-work-code-2017/p-06fad1d9b98f1f8943e2126a (context), wellbeing-at-work-code-2017/p-ed3a2f92096baed1c8e8220e (cited), wellbeing-at-work-code-2017/p-cdebd53359d222a75ba26592 (context), wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (context), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (cited), wellbeing-at-work-code-2017/p-95b2f096b9bad2d70f6c0a5b (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (cited), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff","kind":"financial","title":"An employer that uses the educational institution's external service for the health surveillance of its trainees owes a yearly contribution of EUR 61.13 multiplied by the number of trainees on its health-surveillance list, indexed under art. II.3-20 (Codex art. X.4-9)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-19c4a649fecb531e4f72e8ba","quote":"overeenkomstig de bepalingen van artikel II.3-20."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De basisspilindex bedraagt 101,02."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-697c2f04c62733f0f55cd0c8","quote":"Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer within title X.4 (art. X.4-1, X.4-2) that, under the derogation of art. X.4-6 § 2, uses the occupational physician of the educational institution's external service for the health surveillance of its trainees.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Pay a yearly contribution for the performance of the health surveillance of the trainees.","evidenceIds":["e1"]},"conditions":[{"text":"Scope of title X.4 (art. X.4-1, X.4-2): the title applies to employers, trainees and educational institutions; a trainee is any pupil or student who, within a learning programme organised by an educational institution, actually performs work for an employer in conditions similar to that employer's workers, to gain professional experience; 'educational institution' excludes the institutions organising the vocational training referred to in art. 2, § 1, second paragraph, 1°, b) of the Act of 4 August 1996 (that Act provision was not read).","evidenceIds":["e7","e8","e9"]},{"text":"Applies only where the employer uses the educational institution's external service (art. X.4-9) under art. X.4-6 § 2; otherwise each type of health surveillance is carried out by the employer's own internal or external service (art. X.4-6 § 1). Under art. X.4-6 § 2 a copy of the assessment form goes to the institution, which hands a copy to the employer and to the trainee.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"EUR 61.13 per trainee per year (base amount) multiplied by the number of trainees entered on the list of workers subject to health surveillance of art. I.4-5, § 1, 2°.","evidenceIds":["e1","e2"]},{"text":"Indexed under art. II.3-20: base pivot index 101.02; the amounts are adjusted to the pivot index each year on 1 January. The current indexed amount was not computed.","evidenceIds":["e3","e4","e10"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-19c4a649fecb531e4f72e8ba (X.4-9), p-358d534f264d2e6bf245f868 (X.4-6), p-06fad1d9b98f1f8943e2126a and p-ed3a2f92096baed1c8e8220e (II.3-20), p-697c2f04c62733f0f55cd0c8 (X.4-1), p-56cafdfa486867570ea6d84a (X.4-2).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text whose title note gives text updates to 3 June 2026 (archived copy). Amendments after that date and force on 16 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. X.4-9 forms chapter III of title X.4 ('Specifieke tariefregeling'); the entry-into-force clause of art. X.4-12 concerns chapter IV (arts. X.4-10 to X.4-12), not this chapter. No transitional provision for the contribution was found in the archived text.","The sentence of art. II.3-20 on the pivot index refers to 'de bedragen in deze afdeling' (the minimum flat-rate contributions of book II); it applies to X.4-9 through the express reference in X.4-9, third paragraph. The pivot-index values after the base were not read.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-6765-imp): split from the compound record lk-ccae8034-e05a-44a7-a8c2-deedc0826118, which two blind Opus initial reviews (run-lr5-opus-w13-6765-a and -b) found bundled rules with different actors, triggers or force status; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ccae8034-e05a-44a7-a8c2-deedc0826118","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. X.4-6, Art. X.4-9, Art. 4, Art. X.4-1, Art. X.4-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0

- inputSha256: `927d41fdfc14ae42c41e9a0e17de65ad056df85747777ffb5917f6769e681031`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-191d5f1b7e42eeb66470e1c5 (context), wellbeing-at-work-code-2017/p-9afd5046753ba15b713fd067 (cited), wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0","kind":"obligation","title":"Codex art. IX.2-7: the employer involves the Committee in the risk analysis for personal protective equipment, in particular by asking its prior advice on it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9afd5046753ba15b713fd067","quote":"De werkgever betrekt het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9afd5046753ba15b713fd067","quote":"bij de risicoanalyse, inzonderheid door voorafgaandelijk hierover zijn advies te vragen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer within the scope of title IX.2 (PPE within art. I.1-4, 27°).","evidenceIds":["e1","e3"]},"action":{"text":"Involves the Committee for prevention and protection at work in the risk analysis, in particular by asking its prior advice on it.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Title IX.2 does not apply to ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, PPE specific to the military, police and public-order staff, PPE of road vehicles, sports equipment, self-defence or deterrent material, and portable devices for detecting and signalling risks and nuisances (art. IX.2-1, as amended by the royal decree of 12 May 2024).","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Split in LR5 from lk-5ee40a18-b906-48e5-ae22-affa9fece317; passages: p-9afd5046753ba15b713fd067, p-de9c96586444cd9b458b747b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The text does not identify which risk analysis is meant; in context it follows arts. IX.2-2 to IX.2-6 on identifying risks that call for PPE. Where there is no Committee, the bodies that take over its tasks were not checked for this record.","LR5 improvement 2026-12-12: split from the compound record lk-5ee40a18-b906-48e5-ae22-affa9fece317, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. IX.2-7 duty to involve the Committee. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ee40a18-b906-48e5-ae22-affa9fece317","evidenceIds":["e1"],"note":"Atomic successor: art. IX.2-7 (Committee involvement in the risk analysis) with the art. IX.2-1 scope exclusions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42219bf6-cf67-457f-bebb-eeda2761fd3c

- inputSha256: `6d1ca59e4d9369eb188b09b2265dc77cc1e19b7857fe3885be5d325b8416211c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-c6ff6a29780dc041bb94340f (context), wellbeing-at-work-code-2017/p-1c91bbd6631bd448a4cfb83a (cited), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-8704336d2f9d51d15d0b2191 (context), wellbeing-at-work-code-2017/p-836a02cbd6f57e985bee5f73 (cited), wellbeing-at-work-code-2017/p-bb82c00554ee8dcece5bfe62 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42219bf6-cf67-457f-bebb-eeda2761fd3c","kind":"obligation","title":"Codex on well-being at work art. VIII.1-6: workers exposed to musculoskeletal risks as referred to in art. I.4-1 § 2, 3°, b) are under appropriate health surveillance under book I title 4","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"te onderwerpen aan een passend gezondheidstoezicht."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"activiteit met welbepaald risico : elke activiteit of werkpost waarvoor uit de resultaten van de risicoanalyse het bestaan blijkt van :"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"een verband tussen de blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempogebonden werk en een identificeerbaar risico op een fysieke of mentale werkbelasting voor de werknemer;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-836a02cbd6f57e985bee5f73","quote":"Daartoe voert de werkgever een risicoanalyse uit van de musculoskeletale risico's op het werk overeenkomstig artikel I.2-6"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers exposed to musculoskeletal risks at work as referred to in art. I.4-1, § 2, 3°, b) (an activity with a well-defined risk), not every worker who handles loads.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Place them under appropriate health surveillance under book I title 4.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where the results of the risk analysis show, for the activity or workstation, a link between exposure to an ergonomic load, a load linked to heavy work or monotonous and pace-bound work and an identifiable risk of physical or mental workload for the worker (art. I.4-1, § 2, 3°, b): activity with a well-defined risk); for musculoskeletal risks the employer makes that risk analysis under art. VIII.1-1, § 2.","evidenceIds":["e4","e5","e7"]}],"timing":[{"text":"Inserted by the royal decree of 19 March 2024, in force 25 May 2024.","evidenceIds":["e6"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-89e860f50072edaff5d037cc.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Negative scenario: a worker who handles loads or works in awkward postures, but for whose activity or workstation the risk analysis shows no such link and no identifiable risk, is not subject to this surveillance duty; book I title 4 may still apply on another ground (for example a safety function).","LR5 improvement 2026-12-16: a blind Opus review (run-lr5-opus-w13-874f-a, 16 December 2026; review b passed the record) found that the trigger was stated more broadly than the operative reference to art. I.4-1, § 2, 3°, b). The archived art. I.4-1 is now read and quoted; the condition and actor are narrowed to an activity with a well-defined risk shown by the risk analysis, with a negative scenario. The earlier note that art. I.4-1 was not read is removed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-25","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.1-6, Art. VIII.1-1, Art. I.4-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42f4a2af-009f-456c-91d1-776784daf316

- inputSha256: `26d7cd5e69efc2816d55ac5e06cafe9d0f1d0df4a77df1f3e412386eb24946b9`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0db78344cd48d482675443d2 (cited), wellbeing-at-work-code-2017/p-c857e00fa159099fc8fd3f76 (cited), wellbeing-at-work-code-2017/p-761901da3a1c14aeaa894a12 (context), wellbeing-at-work-code-2017/p-61cad3bafa3d1ba8567073ef (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f4a2af-009f-456c-91d1-776784daf316","kind":"obligation","title":"Where workers are exposed to a fall of more than 2 m, work and walkways are fitted with collective protection: guardrails with intermediate rail and toe board, solid or mesh panels or equivalent, interrupted only at ladder access; the top rail at 1 to 1.2 m, intermediate rail at 40 to 50 cm, toe boards at least 15 cm, panels at least 1 m (70 cm allowed for walls or sills meeting set sizes); dangerous inaccessible zones are signed and physically closed off; and when protection must be removed for special work, effective substitute measures are taken (Codex annex IX.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De kantlijsten zijn ten minste 15 cm hoog."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden doeltreffende vervangende veiligheidsmaatregelen getroffen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0db78344cd48d482675443d2","quote":"arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij volle of uit traliewerk bestaande panelen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"elementen behoorlijk afgebakend."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers are exposed to a fall of more than 2 m (construction sites included).","evidenceIds":["e1"]},"action":{"text":"Equip work and walking surfaces with collective protective equipment: guardrails with intermediate rail and toe board, solid or mesh panels, or equivalent protection, interrupted only at ladder access; mark inaccessible dangerous parts of the site with warning signs and close them off physically; when a protection must be removed temporarily for special work, take effective substitute measures.","evidenceIds":["e1","e2","e3","e10","e11","e13","e14","e15","e16","e18"]},"quantities":[{"text":"Fall height trigger: more than 2 m. Top rail 1 to 1.2 m; intermediate rail 40 to 50 cm; toe board at least 15 cm; panels at least 1 m.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"Height may be reduced to 70 cm for a wall whose height plus thickness is at least 1.3 m, or a window sill where the opening is at most 2 m wide.","evidenceIds":["e8","e9","e12"]},{"text":"Where the physical elements closing off an inaccessible dangerous part of the site stand less than 1.5 m from the void, they must meet the requirements for guardrails and panels (points 2 and 3).","evidenceIds":["e17"]}],"limitations":["Research package rq-1e88a7abf6950588e39767938dad83ec. Passages cited: p-0db78344cd48d482675443d2, p-c857e00fa159099fc8fd3f76.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex IX.1-1 (p-0db78344cd48d482675443d2) only lists the Codex provisions whose risk analysis drives collective measures (electrical installations, temporary work at height, hyperbaric work, chemical, carcinogenic, asbestos and biological agents); it adds no separate rule and is cited for context. Book IV title 5 (art. IV.5-2) and the royal decree of 25 January 2001 annex IV were not compared with this annex here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. NIX.1-2, Art. NIX.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1

- inputSha256: `fbb350f6946d80951cd809d1927c34e6f0a2a62ad263ad161ba34aa9408f42f2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5537dac534d3dd69b3d043bd (context), wellbeing-at-work-code-2017/p-b01f47a96e0ad132888118b4 (cited), wellbeing-at-work-code-2017/p-ff689fac8d1002b20e3392ab (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1","kind":"obligation","title":"The employer must carry out a risk analysis of all night and shift work to find which night services involve special risks or physical or mental strain for the worker, determining and evaluating the causes and degree of reduced alertness and of increased biological activation (Codex art. X.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"de oorzaken en de graad van de verminderde waakzaamheid van de werknemer"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"de oorzaken en graad van de verhoging van de biologische activering"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"Een indicatieve lijst van de onder 1"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b01f47a96e0ad132888118b4","quote":"en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e1"]},"action":{"text":"Carry out a risk analysis of all night and shift work, taking account of the risks inherent in night or shift work, to identify the night services that involve special risks or physical or mental strain; in it determine, specify and evaluate (1) the causes and degree of the worker's reduced alertness and (2) the causes and degree of increased biological activation caused by such a night service. Annex X.1-1 gives an indicative list of such services.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The analysis is made 'without prejudice to' art. I.2-6 (the general risk analysis).","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4da83996-4e8e-426b-9159-a7641f8ed458

- inputSha256: `0f2644366fbd15d9df9471dfd4aeca28c358a50426189b08cd94de56afc6a5dd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fc01a420ea9825a64b2e4b67 (context), wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (cited), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (context), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (cited), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4da83996-4e8e-426b-9159-a7641f8ed458","kind":"obligation","title":"Codex on well-being at work art. VIII.3-3: the employer takes appropriate organisational measures and uses, or provides to workers, appropriate means, in particular work equipment for lifting loads, to avoid workers having to handle loads manually","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fd93665df07f2ffa71b96c27","quote":"passende organisatorische maatregelen te nemen, passende middelen te gebruiken, of zulke middelen aan de werknemers te bezorgen, inzonderheid arbeidsmiddelen voor het heffen van lasten, om te voorkomen dat de werknemers lasten manueel moeten hanteren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fd93665df07f2ffa71b96c27","quote":"De werkgever is ertoe gehouden passende organisatorische maatregelen te nemen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0b1e44420158142497a03921","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer (of workers who could otherwise have to handle loads manually).","evidenceIds":["e2"]},"action":{"text":"Take appropriate organisational measures, use appropriate means or provide such means to the workers, in particular work equipment for lifting loads, so that workers do not have to handle loads manually.","evidenceIds":["e1"]},"conditions":[{"text":"The employer establishes the risk analysis and the prevention measures of arts. VIII.3-2 to VIII.3-4 after obtaining the advice of the competent prevention adviser, the prevention adviser-occupational physician and the Committee (art. VIII.3-5; the quote stops before the bracketed amendment marker, the rest of the sentence is read in the archived text).","evidenceIds":["e3"]}],"limitations":["Split on 2026-12-12 from lk-4430b8ac-d39c-4b97-ba5a-d560736d9621 (see relationships); evidence e1 is that record's quotation e6 of art. VIII.3-3.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. VIII.3-3 does not by its words depend on the art. VIII.3-2 risk analysis (lk-36876e6e-132d-41ac-887d-795a2d5c9c04); art. VIII.3-4 (where handling cannot be avoided, measures taking that analysis into account) is in lk-632bb23c-4f0c-40b1-a856-c496d55331f0. 'Manual handling of loads' is defined in art. VIII.3-1 (any transport or support of a load by one or more workers that, by its characteristics or unfavourable ergonomic conditions, involves risks, in particular of back injury); not quoted here.","LR5 improvement 2026-12-12: created as the atomic successor for the art. VIII.3-3 duty after an independent review found the original joined it with the art. VIII.3-2 risk analysis; the art. VIII.3-5 advice requirement added from the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4430b8ac-d39c-4b97-ba5a-d560736d9621","evidenceIds":["e1"],"note":"Atomic successor: the art. VIII.3-3 duty to avoid manual handling, separated from the art. VIII.3-2 risk analysis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.3-5, Art. VIII.3-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407

- inputSha256: `e518bd540f1b99824eb7e28601de9ced68386ce450606f04523c4fae5b14f295`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c67734b92a2295b1995341e0 (context), wellbeing-at-work-code-2017/p-2bc10ead59aab953bb2db727 (cited), wellbeing-at-work-code-2017/p-bc3bc507f3b3517f96362a78 (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407","kind":"prohibition","title":"It is forbidden to make, use or keep in stock matches containing white phosphorus (Code art. VI.1-32)","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2bc10ead59aab953bb2db727","quote":"Het is verboden wittefosforhoudende lucifers te vervaardigen, te gebruiken en in voorraad te houden."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers and workers within the scope of the Code (reading: the prohibition is impersonal and names no duty-holder); Book VI title 1 applies where chemical agents presenting risks are or may be present at the workplace or an occupational activity involves chemical agents (art. VI.1-1).","evidenceIds":["e2"]},"action":{"text":"Do not make, use or keep in stock matches containing white phosphorus.","evidenceIds":["e1"]},"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The ministerial derogations of arts. VI.1-30 and VI.1-31 (passages p-549a28a96db16f0ad9222642, p-c67734b92a2295b1995341e0) cover only the art. VI.1-29 prohibitions, not this article; no exception was found in the archived text. Whether REACH or product rules also restrict the substance was not checked.","Mainly industrial; unlikely to matter for a construction company (our inference).","LR5 improvement 2026-12-12: split from the compound record lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70, which two independent reviews (run-lr5-opus-w4-fadf-a and -b) found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-32, Art. VI.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-141a9705f394f7afb09aaf45 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-66. De arts-inenter beslist of een basisinenting of een rappelinenting nodig is. Behalve in het geval van contra-indicatie, zal de eerste inspuiting met het vaccin plaatshebben uiterlijk veertien dagen nadat de werknemer met de uitvoering van bovenbedoelde werkzaamheden is begonnen.
```

### wellbeing-at-work-code-2017 p-859d69ca649acc50257abb0c (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-67. Zolang zij, zelfs maar gedeeltelijk of met tussenpozen, werkzaamheden blijven verrichten die een verplichte inenting tegen tetanus vergen, moeten de werknemers periodiek rappelinentingen ondergaan. Deze moeten tien jaar na de basis- of de vorige rappelinenting worden toegediend.
```

### wellbeing-at-work-code-2017 p-c10238ebbe50b3d77a2d592c (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-68.Onverminderd de bepalingen van artikel VII.1-59, dient de [1 preventieadviseur-arbeidsarts]1 onmiddellijk een rappelinenting toe aan de werknemer bij wie hij meer dan vijf jaar na de basisinenting of de rappelinenting een wonde vaststelt waarvan hij denkt dat ze besmetting door Clostridium tetani tot gevolg kan hebben.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Onderafdeling 2.-. Inenting tegen tuberculose en tuberculinetest
```

### wellbeing-at-work-code-2017 p-d70f5c9d11185ed71d61ddcd (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-64-. Voor de toepassing van deze onderafdeling dient te worden verstaan onder:
1� antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;
2� basisinenting: een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin, waarvan de eerste twee worden uitgevoerd met een tussentijd van vier � acht weken en de derde, zes � twaalf maanden na de tweede inspuiting;
3� rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting.
```

### wellbeing-at-work-code-2017 p-50f132e517411d13cc3f2d94 (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-65. In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen tetanus beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen tetanus ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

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

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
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

### wellbeing-at-work-code-2017 p-aea4887fe9eb822efa3d7e31 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109)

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

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-297f778d-506a-4369-bbd3-c87f4b1f0734, lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-373704db-3059-4230-9b17-ad260c24f241, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-297f778d-506a-4369-bbd3-c87f4b1f0734, lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-373704db-3059-4230-9b17-ad260c24f241, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109, lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-297f778d-506a-4369-bbd3-c87f4b1f0734, lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-36876e6e-132d-41ac-887d-795a2d5c9c04, lk-373704db-3059-4230-9b17-ad260c24f241, lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1, lk-4da83996-4e8e-426b-9159-a7641f8ed458, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-b86184b8f8d5e1edc8249485 (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-52. De toepassing van de technieken bedoeld in dit hoofdstuk doet geen afbreuk aan de toepassing van de andere bepalingen van deze titel, tenzij er in hoofdstuk X van deze titel specifieke bepalingen zijn vastgesteld.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448, lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448, lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-fff5aa897918b53ab0eca300 (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-62.[1 Tijdens de werken worden dagelijks metingen van de concentratie aan asbestvezels in de omgevingslucht uitgevoerd, volgens de bepalingen van de bijlage VI.3-4, 1.B, alsook de andere metingen vermeld in deze bijlage.
Wanneer de werken uitgevoerd worden bij een werkgever, stelt de werkgever-opdrachtgever het [2 laboratorium of de laboratoria bedoeld in artikel VI.3-18]2 voor deze metingen aan. Voorafgaand aan deze aanstelling wordt advies aan het Comit� gevraagd. De werkgever die de sloop- en verwijderingswerken zal uitvoeren kan de werken niet beginnen indien de werkgever-opdrachtgever geen laboratorium heeft aangesteld.]1
----------
(1)<KB 2023-02-12/02, art. 12, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 31, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-664fcdd9241fe12fd83e120d (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-72. [1 De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling stelt een jaarverslag op van zijn activiteiten aan de hand van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld, en maakt dit over aan de algemene directie HUA ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK XI. [1 - Aanpassingen aan de stand van de techniek]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e13fc2b194c1e38eafd1c97 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.3-73. [1 Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met ��n of meerdere bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW.
In dat geval legt de werkgever die de werken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW:
1� een gedetailleerde beschrijving van de nieuwe methode of werkwijze, gebruikte installaties en werktuigen, en de structuren/materialen waarop deze zal toegepast worden;
2� een lijst van de bepalingen waarvan wordt afgeweken;
3� een motivering die aantoont dat deze nieuwe methode een beter resultaat waarborgt en minstens een equivalent beschermingsniveau garandeert;
4� een werkplan.
De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd, in de aanwezigheid van een met het toezicht belaste ambtenaar. Na uitvoering van de proefwerf wordt de validering van de methode voorgelegd aan de leidend ambtenaar TWW.
Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
TITEL 4. [1 - Specifieke bepalingen voor asbestverwijderaars]1
----------
(1)<KB 2025-12-19/29, art. 38, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK I. [1 - Erkenning van ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren waarbij belangrijke hoeveelheden asbest kunnen vrijkomen]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
Afdeling 1. [1 - Algemene bepalingen en definities]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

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

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (cited by lk-23f17391-9753-4f84-b299-dcb9abe06448)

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

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-23f17391-9753-4f84-b299-dcb9abe06448)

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

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (cited by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-775b658c9ba44fef40be8e37 (context by lk-2806ae47-9e9f-4b92-9496-76f35b0217ea, lk-36876e6e-132d-41ac-887d-795a2d5c9c04)

```text
Art. VIII.3-1. Voor de toepassing van deze titel wordt onder manueel hanteren van lasten verstaan, elke handeling waarbij een last door ��n of meer werknemers wordt vervoerd of ondersteund, zoals het optillen, neerzetten, duwen, trekken, dragen of verplaatsen van een last, en die vanwege de kenmerken ervan of ergonomisch ongunstige omstandigheden risico's inhoudt voor de werknemers, met name voor rugletsels.
```

### wellbeing-at-work-code-2017 p-2279e403a9e7a055543df986 (context by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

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

### wellbeing-at-work-code-2017 p-0ccc508d59411d40ac3c8ec4 (cited by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

```text
Art. VI.1-49. De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58.
```

### wellbeing-at-work-code-2017 p-16157e435ada219dd264b671 (context by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

```text
Art. VI.1-50. Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd.
```

### wellbeing-at-work-code-2017 p-bc0c14ff4db2125512c85eed (context by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

```text
Art. VI.1-51. De monsterneming wordt verricht door :
1� de werkgever; of
2� de bevoegde preventieadviseur; of
3� de afgevaardigde(n) van het erkend laboratorium, indien voor de meting een beroep wordt gedaan op een erkend laboratorium.
De werknemers en het Comit� worden actief betrokken en geraadpleegd bij de organisatie en de uitvoering van de monsterneming, onder meer om de mogelijkheid te bieden de representativiteit van de metingen voor normale werkomstandigheden na te gaan.
In geval van betwisting betreffende de monsterneming wordt deze toevertrouwd aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-569cee8213d132de67b56346 (cited by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

```text
Art. VI.1-52. Bij het plannen van metingen dient ervoor gewaakt dat aan de metingen een goede representativiteit wordt verzekerd.
Dit houdt in dat :
1� de productieniveaus, omgevingsfactoren en werkzaamheden niet gemanipuleerd of geoptimaliseerd worden;
2� de monsternemingen willekeurig worden gespreid over een voldoende aantal dagen om rekening te houden met de fluctuaties volgens de verschillende productiecycli en seizoenen.
Indien om praktische redenen de bepalingen van bovenvermelde twee punten niet kunnen worden nageleefd, dient er rekening mee gehouden te worden dat de re�le situatie op significante wijze kan afwijken van het verkregen resultaat.
```

### wellbeing-at-work-code-2017 p-4286c416c1d5d3edde8a8094 (context by lk-297f778d-506a-4369-bbd3-c87f4b1f0734)

```text
Art. VI.1-53. De persoon die de monsterneming verricht, heeft hiertoe een specifieke opleiding gekregen en beschikt over de vereiste kwalificaties om deze te verrichten. Daarenboven beschikt hij over schriftelijke instructies met betrekking tot de wijze waarop de ingezette apparatuur moet worden gebruikt. Hij is tevens op de hoogte van de mogelijkheden en beperkingen van de gebruikte techniek.
Bij een actieve monsterneming die het gebruik van pompen inhoudt, gelden de voorschriften opgenomen in bijlage VI.1-1, C.
De nodige maatregelen worden genomen om de monsters veilig en zonder risico voor contaminatie te vervoeren en te bewaren.
De gegevens die nodig zijn voor een correcte uitvoering van de analyse worden genoteerd door de persoon die instaat voor de monsterneming en worden aan het laboratorium overgemaakt.
Over deze aangelegenheid vindt vooraf overleg plaats met het laboratorium. Deze gegevens worden opgenomen in de instructies voor de persoon die de monsters neemt.
```

### wellbeing-at-work-code-2017 p-3a1e445ac1daddc86f5cf5c6 (context by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b)

```text
Art. VI.1-24.De werkgever neemt de nodige maatregelen om de waarschuwings- en andere communicatiesystemen ter beschikking te stellen die nodig zijn om een toegenomen risico voor [1 het welzijn]1 te signaleren, zodat passend kan worden gereageerd en zo nodig onmiddellijk een aanvang kan worden gemaakt met herstelmaatregelen, hulpacties en evacuatie- en reddingsoperaties.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-1617612649d4c1d911680f91 (cited by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b)

```text
Art. VI.1-25. De werkgever voorziet in het nodige, zoals nooddouches, oogspoelfonteinen, neutraliseringsmiddelen en adsorbentia, om de gevolgen van het ongewenst vrijkomen van chemische agentia zoveel mogelijk te beperken.
De ongewenst vrijgekomen producten en de materialen die bij het opruimen werden gebruikt, dienen zo snel mogelijk van de arbeidsplaatsen te worden verwijderd, zodanig dat zij geen gevaar kunnen opleveren voor mens en milieu binnen of buiten de onderneming.
```

### wellbeing-at-work-code-2017 p-44eaf19339b2822e6b3f6a27 (context by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b)

```text
Art. VI.1-26. De werkgever draagt er zorg voor dat informatie over noodmaatregelen terzake van gevaarlijke chemische agentia beschikbaar is.
De interne en externe diensten die bij ongevallen en noodsituaties optreden ontvangen een afschrift van deze informatie, die is vastgesteld in een document, dat deel uitmaakt van het noodplan.
Deze informatie omvat :
1� voorafgaande melding van relevante gevaren van de werkzaamheid, maatregelen voor het vaststellen van gevaren, voorzorgsmaatregelen en ter zake doende procedures, zodat de nooddiensten hun eigen procedures om in te grijpen en voorzorgsmaatregelen kunnen voorbereiden en
2� alle beschikbare informatie over specifieke gevaren die ontstaan of vermoedelijk zullen ontstaan bij een ongeval of noodsituatie, met inbegrip van informatie over procedures die overeenkomstig de artikelen VI.1-21 tot VI.1-26 zijn vastgesteld.
HOOFDSTUK VI. Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-0b2b9e6c44b5df1da858196e (context by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-13.Wanneer uit de resultaten van de in artikel VI.1-6 bedoelde risicoanalyse blijkt dat er een risico voor [1 het welzijn]1 van de werknemers bestaat, worden de in de hoofdstukken IV, V en IX van deze titel vastgestelde specifieke beschermings-, preventie- en bewakingsmaatregelen toegepast.
Deze specifieke maatregelen worden ingeschreven in het globaal preventieplan, bedoeld in artikel I.2-8.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-076db34b10e8c097ef805278 (cited by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-14.Wanneer uit de resultaten van de in artikel VI.1-6 bedoelde risicoanalyse blijkt dat er, gelet op de hoeveelheden van een gevaarlijk chemisch agens die op de arbeidsplaats aanwezig zijn, slechts een gering risico voor [1 het welzijn]1 van de werknemers bestaat en dat de overeenkomstig de artikelen VI.1-11 en VI.1-12 genomen maatregelen voldoende zijn om dit risico terug te dringen, zijn de maatregelen, opgesomd in de hoofdstukken IV, V en IX van deze titel niet van toepassing.
In geval de resultaten van deze risicoanalyse door de werknemersvertegenwoordigers in het Comit� worden betwist, dan worden de bepalingen bedoeld in artikel VI.1-18, derde en vierde lid toegepast.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - Bijzondere preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-dd6fe646ac7e3baeccbf39c2 (context by lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b, lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-15.De werkgever zorgt ervoor dat het risico van een gevaarlijk chemisch agens voor [1 het welzijn]1 van werknemers op het werk wordt weggenomen of tot een minimum wordt verkleind.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-d3daaf80c2ad935e4bc24e58 (context by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-36.[1 Bij productie en gebruik van waterstofcyanide, zijn organische en anorganische cyaanverbindingen en de mengsels die deze stoffen bevatten, en, voor zover deze stoffen en mengsels aan de voorwaarden voldoen om te worden ingedeeld in ��n of meer van de gevarenklassen en categorie�n bedoeld in het tweede lid met ��n of meer van de aldaar vermelde gevarenaanduidingen, als bedoeld in verordening (EG) nr. 1272/2008, neemt de werkgever de gegevens bedoeld in het derde lid op in een register dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaren.
De gevarenklassen en -categorie�n bedoeld in het eerste lid, zijn de volgende:
a) acute toxiciteit categorie 1,2 of 3 (H300, H301, H310, H311, H330, H331);
b) kankerverwekkendheid categorie 1A of 1B (H350);
c) mutageniteit in geslachtscellen categorie 1A of 1B (H340);
d) voortplantingstoxiciteit categorie 1A of 1B (H360);
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling categorie 1 (H370);
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 (H372).
Het in het eerste lid bedoelde register bevat de volgende gegevens:
1� de naam van de stof;
2� de activiteit waarbij de stof wordt gebruikt en het adres waar de activiteit wordt verricht;
3� per werknemer die bij deze activiteit betrokken is, de aard, de graad en de duur van de blootstelling evenals de ten aanzien van die werknemer getroffen preventiemaatregelen;
4� de beschrijving van de in artikel VI. 1-21 bedoelde maatregelen bij ongevallen, incidenten en noodsituaties.]1
----------
(1)<KB 2018-02-07/05, art. 4, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK IX. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-d10af1365064075f10b739fa (cited by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-37.De werkgever neemt de nodige maatregelen om de werknemers die blootgesteld worden aan gevaarlijke chemische agentia te onderwerpen aan een passend gezondheidstoezicht. [2 Dit passend gezondheidstoezicht kan biomonitoring en aanverwante vereisten omvatten.]2
Het gezondheidstoezicht is niet verplicht indien uit de resultaten van de risicoanalyse, die werd uitgevoerd in samenwerking met de [1 preventieadviseur-arbeidsarts]1 en die werd voorgelegd aan het voorafgaand advies van het Comit�, blijkt dat dit zonder enig nut is.
Wanneer een bindende biologische grenswaarde is vastgesteld zoals bepaald in bijlage VI.1-2, is het gezondheidstoezicht verplicht voor het werken met het betrokken chemisch agens, overeenkomstig de in diezelfde bijlage bepaalde procedures.
Werknemers moeten van die verplichting op de hoogte worden gebracht, alvorens hun de taak wordt opgedragen die een risico op blootstelling aan het vermelde gevaarlijke chemisch agens inhoudt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2023-11-16/13, art. 6, 026; Inwerkingtreding : 14-12-2023>
```

### wellbeing-at-work-code-2017 p-8f32f9af6e007a9277d34506 (cited by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-38. Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.
Dit toezicht wordt aangevuld met de meest geschikte technieken voor het opsporen van aanwijzingen voor de ziekte of de schadelijke gevolgen voor de gezondheid. De bijlage VI.1-4 bevat een exemplatieve lijst van deze technieken evenals hun minimale uitvoeringstermijn.
De Minister kan deze bijlage aanpassen aan de stand van de wetenschap.
```

### wellbeing-at-work-code-2017 p-125b8221103a463db0ed2b7f (context by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3)

```text
Art. VI.1-39. Gezondheidstoezicht, waarvan de resultaten in aanmerking zullen worden genomen bij de toepassing van preventieve maatregelen op de specifieke arbeidsplaats, is passend wanneer :
1� het mogelijk is een verband te leggen tussen de blootstelling van de werknemer aan een gevaarlijk chemisch agens op het werk en een aantoonbare ziekte of schadelijke gevolgen voor de gezondheid; en
2� de ziekte of de schadelijke gevolgen voor de gezondheid zich vermoedelijk zouden voordoen in de specifieke werkomstandigheden van de werknemer; en
3� de onderzoeksmethode voor de werknemers slechts een verwaarloosbaar risico oplevert, dat niet opweegt tegen het gezondheidsrisico dat men loopt wanneer men de onderzoeksmethode niet zou toepassen;
4� er deugdelijke technieken voor het opsporen van de ziekte of de schadelijke gevolgen voor de gezondheid bestaan.
```

### wellbeing-at-work-code-2017 p-c383ec9a53865e4d5f9c24d6 (context by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-373704db-3059-4230-9b17-ad260c24f241, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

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

### wellbeing-at-work-code-2017 p-47958023bd3d7e37e64a6fc3 (cited by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-373704db-3059-4230-9b17-ad260c24f241, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

```text
Art. VI.1-1. Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn.
```

### wellbeing-at-work-code-2017 p-eb446d9983ddbdc858c89cf8 (context by lk-2ad3be53-a61f-4bc4-802d-704827eb38d3, lk-373704db-3059-4230-9b17-ad260c24f241, lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

```text
Art. VI.1-2. Deze titel doet geen afbreuk aan de bepalingen betreffende chemische agentia waarop maatregelen voor stralingsbescherming van toepassing zijn uit hoofde van het algemeen reglement ioniserende stralingen.
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-20. [1 Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1� door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2� door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-21. [1 Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1� een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3� zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7� indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8� geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9� indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10� de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11� beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (context by lk-3541f087-b0df-4427-9c9e-23ee344c0a9c)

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

### wellbeing-at-work-code-2017 p-9bc0a7bc684cb62744262ee8 (cited by lk-3541f087-b0df-4427-9c9e-23ee344c0a9c)

```text
Art. VI.3-38.� 1. [2 Onder voorbehoud van de toepassing van boek VI, titel 2, wordt bij alle werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, de blootstelling van werknemers aan stof afkomstig van asbest of asbesthoudende materialen op de arbeidsplaats tot een minimum beperkt en wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde bedoeld in artikel VI.3-2, 4�.]2
De werkgever neemt hiertoe de volgende maatregelen :
a) v��r aanvang van de werken stelt hij de [1 preventieadviseur-arbeidsarts]1 en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;
b) [2 het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;]2
c) [2 de werkproc�d�s zijn zo ingericht dat er geen asbeststof vrijkomt of, indien dat onmogelijk is, dat wordt vermeden dat asbeststof vrijkomt in de lucht, door middel van maatregelen zoals:
- de onderdrukking van asbeststof;
- de afzuiging van asbeststof bij de bron;
- het continu laten neerslaan van in de lucht zwevende asbestvezels;]2
d) enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;
e) alle lokalen en uitrustingen die dienen voor de behandeling van asbest of die met asbest of asbesthoudend materiaal in contact komen, kunnen en worden doeltreffend en regelmatig gereinigd en onderhouden;
f) asbest en materialen waaruit asbestvezels vrijkomen of stof dat asbest bevat, worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren en gekenmerkt overeenkomstig de bepalingen van de bijlage bij het koninklijk besluit van 23 oktober 2001;
[2 g) de werknemers ondergaan een passende ontsmettingsprocedure;
h) bij werkzaamheden in gesloten ruimten wordt adequate bescherming gewaarborgd;]2
� 2. V��r de aanvang van de werken stelt de werkgever de procedures vast om het afval te verwijderen.
Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval.
De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt volgens de bepalingen van � 1, tweede lid, f) en van de arbeidsplaats weggevoerd.
De in deze paragraaf bedoelde afvalstoffen worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen.
� 3. Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :
a) de plaatsen waar de werken worden uitgevoerd, worden, volgens de bepalingen van artikel VI.2-6, afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden en de gevolgen die het voor de gezondheid kan hebben;
b) enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (cited by lk-3541f087-b0df-4427-9c9e-23ee344c0a9c)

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

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (context by lk-3541f087-b0df-4427-9c9e-23ee344c0a9c)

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

### wellbeing-at-work-code-2017 p-fb78cd6c8d3c1521327196c7 (context by lk-373704db-3059-4230-9b17-ad260c24f241)

```text
Art. VI.1-43.In de gevallen bedoeld in artikel VI.1-42 treft de werkgever de volgende maatregelen :
1� hij herziet onverwijld de risicoanalyse die overeenkomstig artikel VI.1-6 is uitgevoerd;
2� hij herziet onverwijld de maatregelen die overeenkomstig de artikelen VI.1-11 tot VI.1-20 genomen zijn om het risico op te heffen of te verkleinen;
3� hij houdt rekening met het advies van de [1 preventieadviseur-arbeidsarts]1 en desgevallend van de met het toezicht belaste ambtenaar bij het nemen van maatregelen die nodig zijn om het risico op te heffen of te verkleinen in overeenstemming met de artikelen VI.1-15 tot VI.1-20, met inbegrip van het eventueel geven van ander werk aan de werknemer waarbij geen blootstellingsrisico meer bestaat; en
4� hij zorgt voor voortgezet gezondheidstoezicht en treft maatregelen voor een heronderzoek van de gezondheidstoestand van elke andere werknemer die op soortgelijke wijze is blootgesteld. In dergelijke gevallen kunnen de [1 preventieadviseur-arbeidsarts]1, dan wel de met het toezicht belaste ambtenaar voorstellen de blootgestelde personen een medisch onderzoek te laten ondergaan.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK X. - Grenswaarden voor beroepsmatige blootstelling
```

### wellbeing-at-work-code-2017 p-c9e00b63d3e5114f3a9ac643 (cited by lk-373704db-3059-4230-9b17-ad260c24f241)

```text
Art. VI.1-44. De werkgever is ertoe gehouden de blootstelling zo laag mogelijk te houden. In elk geval is het verboden de grenswaarden opgenomen in bijlage VI.1-1 te overschrijden.
```

### wellbeing-at-work-code-2017 p-851c9b6bedeeb32014a658dc (cited by lk-373704db-3059-4230-9b17-ad260c24f241)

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

### wellbeing-at-work-code-2017 p-b80729a7a7deca2a6847ffdf (context by lk-373704db-3059-4230-9b17-ad260c24f241)

```text
Art. VI.1-46. De blootstelling via de ademhaling kan worden beoordeeld door de concentratie van het chemisch agens in de ademzone te meten.
Om technische redenen wordt deze ruimte gedefinieerd als een halve bol met een straal van 30 cm die zich bevindt voor het aangezicht. Het centrum van deze bol ligt op het middelpunt van een lijn die de oren verbindt. De basis van deze halve bol ligt in het vlak van deze lijn, het hoogste punt van het hoofd en het strottenhoofd.
Deze definitie is niet van toepassing wanneer ademhalingsbescherming gebruikt wordt.
```

### wellbeing-at-work-code-2017 p-f3e254fba98cf7a5d521d06f (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-8. Vooraleer de stagiair te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling van deze dienst en na advies van het Comit�, de nodige maatregelen inzake onthaal en begeleiding van de stagiairs, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om ervoor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
HOOFDSTUK III. - Specifieke tariefregeling
```

### wellbeing-at-work-code-2017 p-19c4a649fecb531e4f72e8ba (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-9. De werkgever die een beroep doet op de externe dienst van de onderwijsinstelling is voor de uitvoering van het gezondheidstoezicht jaarlijks een bijdrage verschuldigd van 61,13 euro vermenigvuldigd met het aantal stagiairs.
Het aantal stagiairs dat in aanmerking moet genomen worden voor de berekening van de bijdrage in het eerste lid stemt overeen met het aantal stagiairs ingeschreven op de lijsten van werknemers die aan het gezondheidstoezicht onderworpen zijn, bedoeld in artikel I.4-5, � 1, 2�.
De bijdrage bedoeld in het eerste lid wordt ge�ndexeerd, overeenkomstig de bepalingen van artikel II.3-20.
HOOFDSTUK IV. - Voorwaarden waaronder de onderwijsinstelling belast kan worden met de verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-9f40e9dfdd82da0f12255ee2 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-10. Indien de kandidaat-stagiair in de onderwijsinstelling een activiteit uitvoert die gelijkaardig is aan de arbeid die hij zal uitvoeren bij de werkgever, is de onderwijsinstelling belast met de volgende opdrachten :
1� zij voert de risicoanalyse bedoeld in artikel X.3-3 uit voor de activiteiten verricht in de onderwijsinstelling;
2� zij stelt in toepassing van artikel X.3-3 de preventiemaatregelen vast die van toepassing zijn in de onderwijsinstelling;
3� zij stelt de werkgever in kennis van de resultaten van de risicoanalyse en van de toe te passen preventiemaatregelen.
Wanneer de kandidaat-stagiairs gelijkaardige activiteiten verrichten als de werknemers van de onderwijsinstelling en voor zover er voor deze werknemers een risicoanalyse werd uitgevoerd overeenkomstig artikel I.2-6, blijft de in het eerste lid, 1� bedoelde risicoanalyse beperkt tot een aanvulling van deze risicoanalyse met de gegevens die in toepassing van artikel X.3-3 specifiek zijn voor de jongeren op het werk.
In dat geval worden de preventiemaatregelen die vastgesteld werden voor de werknemers van de onderwijsinstelling aangevuld met de preventiemaatregelen die specifiek zijn voor de jongeren op het werk, om te beantwoorden aan de verplichting bedoeld in het eerste lid, 2�.
Voor het uitoefenen van de in het eerste lid bedoelde verplichtingen doet de onderwijsinstelling een beroep op de interne of externe dienst van de onderwijsinstelling.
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

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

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

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (context by lk-3e2b0f32-dd03-400d-9cc5-bb71e986e2ff)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-191d5f1b7e42eeb66470e1c5 (context by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

```text
Art. IX.2-6. In elk geval is de werkgever ertoe gehouden voor de activiteiten en arbeidsomstandigheden bepaald in bijlage IX.2-2, de PBM vermeld in die bijlage ter beschikking te stellen van de werknemers.
```

### wellbeing-at-work-code-2017 p-9afd5046753ba15b713fd067 (cited by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

```text
Art. IX.2-7. De werkgever betrekt het Comit� bij de risicoanalyse, inzonderheid door voorafgaandelijk hierover zijn advies te vragen.
Afdeling 4. - Voorwaarden waaraan PBM moeten beantwoorden
```

### wellbeing-at-work-code-2017 p-24aa1117893cacca03ac5cfc (context by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

```text
Art. IX.2-8. De werkgever mag uitsluitend PBM ter beschikking stellen van de werknemers die inzake ontwerp en constructie beantwoorden aan de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM.
Wanneer de werkgever PBM ter beschikking moet stellen van zijn werknemers, waarvan de aanvullingen of de accessoires niet onderworpen zijn aan een Europese richtlijn die betrekking heeft op hun ontwerp en hun constructie, zorgt hij ervoor dat deze aanvullingen of accessoires worden vervaardigd op basis van de meest geschikte erkende regels van goed vakmanschap.
De werkgever mag de PBM die in gebruik genomen zijn v��r 1 juli 1995 en die niet in overstemming zijn met de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM, verder ter beschikking stellen van de werknemers, indien ze voldoen aan de eisen omschreven in artikel IX.2-9.
```

### wellbeing-at-work-code-2017 p-2a917575c2fb90896b6f865c (context by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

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

### wellbeing-at-work-code-2017 p-de9c96586444cd9b458b747b (cited by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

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

### wellbeing-at-work-code-2017 p-8e2e757b33f065c5fb6b2145 (context by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

```text
Art. IX.2-2.De werkgever is er, overeenkomstig de bepalingen van artikel 5 van de wet en de artikelen I.2-6 en I.2-7, toe gehouden de risico's inherent aan de arbeid op te sporen en de ge�igende materi�le maatregelen te treffen om hieraan te verhelpen.
Wanneer de risico's niet uitgeschakeld kunnen worden aan de bron of niet voldoende beperkt kunnen worden met maatregelen, methodes of proced�s op het gebied van de arbeidsorganisatie of met collectieve technische beschermingsmiddelen, [1 worden de PBM gebruikt waarvan een niet uitputtende lijst is opgenomen in de bijlage IX.2-3]1.
----------
(1)<KB 2021-10-17/05, art. 2, 017; Inwerkingtreding : 14-11-2021>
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

### wellbeing-at-work-code-2017 p-8704336d2f9d51d15d0b2191 (context by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-836a02cbd6f57e985bee5f73 (cited by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-bb82c00554ee8dcece5bfe62 (context by lk-42219bf6-cf67-457f-bebb-eeda2761fd3c)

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

### wellbeing-at-work-code-2017 p-0db78344cd48d482675443d2 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-1. BIJLAGE IX.1-1
Bepalingen betreffende de collectieve maatregelen bedoeld in artikel IX.1-6
De risicoanalyse, opgelegd door artikel IX.1-4, moet de werkgever toelaten de maatregelen te treffen die voortvloeien uit de toepassing van de volgende bepalingen:
Boek III,. titel 2 elektrische installaties;
Boek IV,. titel 5 arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2, � 4 en � 5;
Boek V,. titel 4 werkzaamheden in een hyperbare omgeving, inzonderheid artikel V.4-17;
Boek VI,. titel 1 chemische agentia, inzonderheid artikel VI.1-16, derde lid, 2� ;
Boek VI,. titel 2 kankerverwekkende en mutagene agentia op het werk, inzonderheid artikel VI.2-5, 7� ;
Boek VI,. titel 3 asbest, inzonderheid artikel VI.3-44;
Boek VII,. titel 1 biologische agentia op het werk, inzonderheid artikel VII.1-16, 3�.
```

### wellbeing-at-work-code-2017 p-c857e00fa159099fc8fd3f76 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-2. BIJLAGE IX.1-2
Lijst van activiteiten en arbeidsomstandigheden, bedoeld in artikel IX.1-9, waarvoor het ter beschikking stellen van CBM noodzakelijk is
Voorkoming van het vallen van werknemers
In toepassing van de bepalingen van Boek IV, titel 5 en inzonderheid artikel IV.5-2, � 4 en � 5, treft de werkgever de volgende maatregelen:
1. Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:
a. hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;
b. hetzij volle of uit traliewerk bestaande panelen;
c. hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt.
Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder.
2. De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken.
Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen.
De kantlijsten zijn ten minste 15 cm hoog.
3. De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog en bieden een gelijkwaardige veiligheid als die van de beveiligingsinrichting beschreven in punt 2.
4. De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:
a. uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;
b. uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m.
5. Behalve als het gaat om gelaste, geklonken of geschroefde metalen elementen, zijn de leuningen, tussenleuningen, de kantlijsten en de panelen aan de binnenkant van het steunelement vastgehecht.
6. Als sommige gedeelten van de bouwplaats niet voor de arbeid toegankelijk zijn en de toegang ertoe gevaar oplevert voor de werknemers, worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar, overeenkomstig de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van boek III, titel 6, en worden ze door materi�le elementen behoorlijk afgebakend. Deze materi�le elementen beletten de onvrijwillige toegang tot deze gedeelten van de bouwplaats.
7. Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3.
8. Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt, worden doeltreffende vervangende veiligheidsmaatregelen getroffen, zoals automatisch werkende leuningen of panelen, beweegbare leuningen of panelen, handvatten, veiligheidsgordels of elk ander middel om het vallen van werknemers, materieel of materialen te voorkomen.
```

### wellbeing-at-work-code-2017 p-761901da3a1c14aeaa894a12 (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.2-1.[1 BIJLAGE IX.2-1]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 04-11-2021, p. 111070)
----------
(1)<KB 2021-10-17/05, art. 5, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-61cad3bafa3d1ba8567073ef (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
De tot de werkpost(en) behorende apparatuur mag geen voor de werknemers hinderlijke warmte veroorzaken.
f) Straling:
Alle straling, met uitzondering van het zichtbare deel van het elektromagnetisch spectrum, moet worden verminderd tot uit het oogpunt van de bescherming van [1 het welzijn]1 van de werknemers verwaarloosbare niveaus.
g) Vochtigheid :
Er moet een toereikende vochtigheidsgraad worden gecre�erd en gehandhaafd.
3� Interface computer/mens :
Bij de uitwerking, de keuze, de aankoop en de wijziging van programmatuur alsmede bij de definitie van de taken die het gebruik van beeldschermen meebrengen, moet de werkgever met de volgende factoren rekening houden :
a) de programmatuur moet zijn aangepast aan de te verrichten taak;
b) de programmatuur moet gemakkelijk kunnen worden gebruikt en moet in voorkomend geval kunnen worden aangepast aan het kennis- en ervaringsniveau van de gebruiker; er mag zonder medeweten van de werknemers geen gebruik worden gemaakt van een kwantitatief of kwalitatief controlemechanisme;
c) de systemen moeten de werknemers gegevens verschaffen over de werking ervan;
d) de systemen moeten de informatie visualiseren in een vorm en een tempo die zijn aangepast aan de operateurs;
e) in het bijzonder bij de verwerking van informatie door de mens moeten de beginselen van de ergonomie worden toegepast.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5537dac534d3dd69b3d043bd (context by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1)

```text
Art. X.1-1. Voor de toepassing van deze titel wordt verstaan onder :
1� nachtarbeid : alle arbeid die tussen 20 en 6 uur wordt verricht;
2� nachtarbeider : iedere werknemer die nachtarbeid verricht of iedere werknemer die nachtprestaties verricht waarin zijn arbeidsregeling voorziet, in de zin van artikel 1 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid;
3� ploegenarbeid : elke regeling van de arbeid in ploegen, waarbij werknemers na elkaar op dezelfde werkplek werken, volgens een bepaald rooster, ook bij toerbeurt en al dan niet continu, met als gevolg dat de werknemers over een bepaalde periode van dagen of weken op verschillende tijden moeten werken;
4� werknemer in ploegendienst: iedere werknemer die volgens een dienstrooster in ploegenarbeid werkt.
```

### wellbeing-at-work-code-2017 p-b01f47a96e0ad132888118b4 (cited by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1)

```text
Art. X.1-2-. � 1. Onverminderd de toepassing van artikel I.2-6, verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen, en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid.
� 2. Om de prestaties te achterhalen die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengen moet de werkgever in zijn risicoanalyse volgende punten vaststellen, nader bepalen en evalueren :
1� de oorzaken en de graad van de verminderde waakzaamheid van de werknemer, die reeds zelf is verminderd omwille van de biologische desactivering tijdens de nacht;
2� de oorzaken en graad van de verhoging van de biologische activering, veroorzaakt door de nachtprestatie die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt.
Een indicatieve lijst van de onder 1� en 2� bedoelde prestaties is opgenomen in bijlage X.1-1.
```

### wellbeing-at-work-code-2017 p-ff689fac8d1002b20e3392ab (context by lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1)

```text
Art. X.1-3. � 1. Als uit de resultaten van de in artikel X.1-2 bedoelde risicoanalyse blijkt dat een bepaalde nachtprestatie bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt, moet de werkgever maatregelen nemen door waarborgen in te bouwen, zoals:
1� zorgen voor een gezondheidstoezicht dat specifiek is afgestemd op de bijzondere risico's en op de lichamelijke of geestelijke spanningen bedoeld in artikel X.1-2, � 2;
2� aanpassen van de werkposten op basis van ergonomische criteria;
3� de risico's inherent aan alle nacht- en ploegenarbeid in overweging nemende, de bijzondere risico's en de lichamelijke of geestelijke spanningen zo veel mogelijk beperken, rekening houdend met de toevoeging van die risico's en de samenvoeging van hun effecten.
� 2. De door de werkgever te nemen maatregelen zoals bepaald in � 1 worden vooraf ter advies voorgelegd aan het Comit� en maken integraal deel uit van het globaal preventieplan, zoals bedoeld in artikel I.2-8.
```

### wellbeing-at-work-code-2017 p-c67734b92a2295b1995341e0 (context by lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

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

### wellbeing-at-work-code-2017 p-2bc10ead59aab953bb2db727 (cited by lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

```text
Art. VI.1-32. Het is verboden wittefosforhoudende lucifers te vervaardigen, te gebruiken en in voorraad te houden.
```

### wellbeing-at-work-code-2017 p-bc3bc507f3b3517f96362a78 (context by lk-4dc2b44c-5a0f-4068-8b86-c3ec41ca2407)

```text
Art. VI.1-33. Het is verboden in lijm oplosmiddelen te gebruiken die meer dan 1 volumeprocent koolstofdisulfide bevatten.
```

