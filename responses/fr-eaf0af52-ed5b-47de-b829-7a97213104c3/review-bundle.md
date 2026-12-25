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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 }
]
```

## lk-033af11d-8303-4b6c-994d-0fa73cc8b823

- inputSha256: `99608a72735d3143463b6a8b091f6fa311164803b44ad6b06e45d64327235947`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (context), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (cited), flemish-vlarem-ii-1995/p-df2e975d65e2473406885f0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-033af11d-8303-4b6c-994d-0fa73cc8b823","kind":"obligation","title":"VLAREM II art. 5.51.2.2, second and third paragraphs (chapter 5.51, contained use of genetically modified and/or pathogenic organisms, installations of rubric 51, version from 1 August 2006): the biosafety coordinator supervises the risk assessment of the contained use carried out by the users and coordinates the notifications or authorisation applications of chapter 5.51, and also has as tasks: training the staff involved in the contained use, waste management, seeing to it that all necessary measures are taken when an accident occurs, a quality registration of the data on the GMOs and/or pathogens used, supervising storage of GMOs and/or pathogenic organisms, internal transport and disinfection of the premises, organising and taking part in company inspections, maintenance and checking of the equipment, generally ensuring the biosafety of the installation, giving the users the support they need and supervising the compilation of the biosafety files","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"ART. 5.51.2.2. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"Daarnaast heeft de bioveiligheidscoördinator nog als taak:\n1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;\n2° voor het afvalbeheer te zorgen;\n3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;\n4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;\n5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;\n6° bedrijfsinspecties te organiseren en eraan deel te nemen;\n7° te waken over het onderhoud en de controle van de apparatuur;\n8° in het algemeen de bioveiligheid van de inrichting te verzekeren;\n9° aan de gebruikers de nodige ondersteuning te bie­den;\n10° supervisie te houden over het samenstellen van de\nbioveiligheidsdossiers."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df84cddf1c3fa24c484aeb57","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst."}],"actor":{"text":"The biosafety coordinator appointed under the first paragraph of art. 5.51.2.2 for an installation of rubric 51 (chapter 5.51, art. 5.51.1.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Supervises the risk assessment of the contained use carried out by the users and coordinates the notifications or authorisation applications described in chapter 5.51; in addition: 1° provides training for the staff involved in the contained use; 2° takes care of waste management; 3° sees to it that all necessary measures are taken when an accident occurs; 4° watches over a quality registration of the data on the GMOs and/or pathogens used; 5° supervises the way GMOs and/or pathogenic organisms are stored, internal transport and the disinfection of the premises; 6° organises and takes part in company inspections; 7° watches over the maintenance and checking of the equipment; 8° in general ensures the biosafety of the installation; 9° gives the users the support they need; 10° supervises the compilation of the biosafety files.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies within chapter 5.51 of VLAREM II, whose provisions apply to the installations of rubric 51 of the classification list (art. 5.51.1.1).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 1 August 2006.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.51.2.2 in its version from 1 August 2006, without end date, and art. 5.51.1.1 (no start date printed); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 5.51.2.2 as (01/08/2006 - ...) with the same wording. The authentic Belgian Official Gazette text was not checked.","The user's duty to appoint the coordinator, with the required competence, experience, time and means (first paragraph), is in lk-d6490f0a-b94a-4793-a849-f163d1e83caf. The article assigns these tasks to the coordinator and does not say how their performance is documented or checked.","LR5 improvement 2026-12-25: split from the compound record lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00; this record states the second and third paragraphs of art. 5.51.2.2 (all tasks of the biosafety coordinator, including the ten tasks of the third paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.51.2.2, second and third paragraphs (tasks of the biosafety coordinator)."}]}
```

## lk-362cce7c-421a-4576-98a5-b33e47e2c78b

- inputSha256: `633446e5104705562577101941dbb6369d4631052b7acc80f9e190b1ce625cc2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-624daf98c9489a69537fac4b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-e3d742ec1ab40b8a78082527 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-25bd5f1ab72953fddfa80498 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-362cce7c-421a-4576-98a5-b33e47e2c78b","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, first paragraph (Part 4, general environmental conditions for classified installations, version from 1 March 2009): without prejudice to the provisions on water, soil, groundwater and air pollution and on waste management, and in accordance with Directive 87/217/EEC, the necessary measures are taken in the use of asbestos and in work with asbestos-containing products so that asbestos emissions into the environment and asbestos waste are reduced and prevented at source as far as is reasonably possible; in the use of asbestos these measures imply the use of the best available techniques, including recycling or treatment where appropriate","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."}],"actor":{"text":"Whoever uses asbestos or works with asbestos-containing products within a classified installation or activity (Part 4, art. 3.1.1, § 1). Under art. 1.1.2, 'gebruik van asbest' (use of asbestos) means activities in which more than 100 kg of raw asbestos a year is treated and which concern the production of raw asbestos from asbestos-bearing rock or the manufacture and industrial finishing of products containing raw asbestos; 'werken met asbesthoudende produkten' (work with asbestos-containing products) means other activities through which asbestos can enter the environment. The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3","e6","e7"]},"action":{"text":"Takes the necessary measures so that asbestos emissions into the environment and asbestos waste are reduced and prevented at source, as far as is reasonably possible; in the use of asbestos, uses the best available techniques, including recycling or treatment where appropriate.","evidenceIds":["e5"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Without prejudice to the provisions on water, soil, groundwater and air pollution and on waste management; in accordance with Directive 87/217/EEC.","evidenceIds":["e5"]},{"text":"The best-available-techniques sentence applies to the 'use of asbestos' ('Bij gebruik van asbest'), as defined in art. 1.1.2, and not to other work with asbestos-containing products.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The definitions were read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12), in the asbestos definitions for chapters 2.6, 4.7 and 6.4. For existing installations, art. 4.7.0.2 lists factors to take into account when applying the best-available-techniques requirement (lk-7016b71a-2f4a-42a2-af92-000000000061). Directive 87/217/EEC is not archived and was not read.","The other rules of art. 4.7.0.1, § 1 are: point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states the first paragraph of art. 4.7.0.1, § 1, with the Part 4 classified-installation scope and the art. 1.1.2 definitions. Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, first paragraph (reduction at source, best available techniques)."}]}
```

## lk-39846d18-e072-4eb1-99d1-e9e5fc207613

- inputSha256: `e4a96f03fcd019a97c351f3319e5161e899003d935485f9edf19602ee7bd9a91`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39846d18-e072-4eb1-99d1-e9e5fc207613","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 4° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that in the demolition of asbestos-containing buildings, structures and installations and the removal of asbestos or asbestos-containing materials from them, where asbestos fibres or dust can be released, no asbestos enters the environment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever demolishes asbestos-containing buildings, structures or installations, or removes asbestos or asbestos-containing materials from them, within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that, in such demolition or removal where asbestos fibres or dust can be released, no asbestos enters the environment.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Only where asbestos fibres or asbestos dust can be released during the demolition or removal.","evidenceIds":["e5"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 4° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 4°."}]}
```

## lk-627f1284-242b-4de1-afbe-aade7b3eae97

- inputSha256: `ba40a5943f53cabe11c5fefeaf4e7ea294b0295384adbe8760eba65c643c981f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4ea15bffa25c283af4b16141 (context), flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (cited), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-627f1284-242b-4de1-afbe-aade7b3eae97","kind":"obligation","title":"VLAREM II art. 5.53.1.2, first and second sentences (chapter 5.53, groundwater extraction, installations of rubric 53, version from 6 October 2024): the groundwater extraction is constructed, changed, rebuilt and operated according to the rules of good workmanship in the code of good practice for drilling, operating and closing boreholes for groundwater extraction of annex 5.53.1, and any pollution of the groundwater, both during construction and during operation, is avoided","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"ART. 5.53.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."}],"actor":{"text":"Operator of a groundwater extraction that is an installation of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1, § 1). The sentences are worded passively and do not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Constructs, changes, rebuilds and operates the groundwater extraction according to the rules of good workmanship laid down in the code of good practice for drilling, operating and closing boreholes for groundwater extraction (annex 5.53.1 to VLAREM II), and avoids any pollution of the groundwater, both during construction and during operation.","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.53 of VLAREM II, whose provisions apply to the installations of rubric 53 of the classification list (art. 5.53.1.1, § 1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.53.1.2 in its version from 6 October 2024 and art. 5.53.1.1 in its version from 26 November 2022, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both articles as open-ended versions from the same dates with the same wording. Art. 5.53.1.1, § 2 is printed only as '§ 2....' in both archived copies, so any scope rule it holds stays unknown. The authentic Belgian Official Gazette text was not checked.","The content of annex 5.53.1 is not restated here. The recognised-drilling-company requirement of the third sentence of art. 5.53.1.2 is in lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11. For non-classified groundwater extractions and borings, art. 6.9.1.1 has its own code-of-good-practice rule (lk-1eae5233-c357-4937-8091-eec7f4db8996).","LR5 improvement 2026-12-25: split from the compound record lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80; this record states the first and second sentences of art. 5.53.1.2 (code of good practice, avoiding groundwater pollution). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.1.2, first and second sentences (code of good practice, avoiding groundwater pollution)."}]}
```

## lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca

- inputSha256: `789ed684e17d24220071ba2e27460f1bceac5eba3cdd3c02947f37c2d56b406e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-624daf98c9489a69537fac4b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-e3d742ec1ab40b8a78082527 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-25bd5f1ab72953fddfa80498 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 3° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that activities connected with work with asbestos-containing products cause no appreciable environmental pollution by asbestos fibres or dust","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."}],"actor":{"text":"Whoever carries out activities connected with work with asbestos-containing products within a classified installation or activity (Part 4, art. 3.1.1, § 1); art. 1.1.2 defines such work as activities other than the use of asbestos through which asbestos can enter the environment. The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3","e7"]},"action":{"text":"Takes the necessary measures so that activities connected with work with asbestos-containing products cause no appreciable ('geen noemenswaardige') environmental pollution by asbestos fibres or dust.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The definition was read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12).","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 3° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 3°."}]}
```

## lk-9578988e-bd57-4a7b-9312-c82e064d7143

- inputSha256: `fea4b312b6c86c529c330042a58d01dd51e7ed9c487b873210f3a3de584e8d67`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9578988e-bd57-4a7b-9312-c82e064d7143","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 1° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that during transport, loading and unloading of waste containing asbestos fibres or asbestos dust, these fibres and dust are not released into the air and no liquids that may contain asbestos fibres are lost","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever transports, loads or unloads waste containing asbestos fibres or asbestos dust within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that, during transport, loading and unloading of waste containing asbestos fibres or asbestos dust, the fibres and dust are not released into the air and no liquids that may contain asbestos fibres are lost.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 1° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 1°."}]}
```

## lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11

- inputSha256: `6b5705b9824d52e7e673d53cebba7dffbc18fd2f076b4a1755c22f009c4e626f`
- dependencyDigests: `{"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b": "54d1bdf10703a9626803fcbdda66a12286f371e31bb80510330a3b2938b7b230"}`
- passages: flemish-vlarem-ii-1995/p-4ea15bffa25c283af4b16141 (context), flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (cited), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-4441d9f1112c3df498ac1820 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5e8126be745febe6a1156c46 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-4767af92275d91751b9407fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11","kind":"obligation","title":"VLAREM II art. 5.53.1.2, third sentence (chapter 5.53, groundwater extraction, installations of rubric 53, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction and taking a groundwater extraction out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope (VLAREL excludes borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"ART. 5.53.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5e8126be745febe6a1156c46","versionStart":"2024-10-06","quote":"wordt de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning” vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning”."}],"actor":{"text":"Whoever has a boring carried out, the well construction of a groundwater extraction constructed or changed, or a groundwater extraction taken out of service, for an installation of rubric 53 (chapter 5.53, art. 5.53.1.1, § 1); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.53 of VLAREM II, whose provisions apply to the installations of rubric 53 of the classification list (art. 5.53.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity excluded from the scope of a drilling company under VLAREL art. 6, 7°, a). In the archived VLAREL (art. 6, first paragraph, 7°, a), version from 11 December 2026 to 31 December 2026; the versions from 1 January 2026 to 10 December 2026 and from 1 January 2027 have the same wording) these are borings carried out under the Soil Decree (Bodemdecreet) and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit ('voor zover die niet vergunningsplichtig zijn').","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]},{"text":"Before 6 October 2024 the sentence described the works as constructing, changing, rebuilding and taking out of service a groundwater extraction ('Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning'); art. 17 of the decree of the Flemish Government of 21 June 2024 replaced that wording, from 6 October 2024, by the current wording (carrying out a boring, constructing or changing the well construction of a groundwater extraction, and taking a groundwater extraction out of service).","evidenceIds":["e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.53.1.2 in its version from 6 October 2024 and art. 5.53.1.1 in its version from 26 November 2022, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both articles as open-ended versions from the same dates with the same wording. Art. 5.53.1.1, § 2 is printed only as '§ 2....' in both archived copies, so any scope rule it holds stays unknown. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) was read in the archived Codex Vlaanderen consolidation (flemish-vlarel-2010, SHA-256 a93b4ad3…) in its versions from 1 January 2026 to 10 December 2026, from 11 December 2026 to 31 December 2026 and from 1 January 2027; earlier VLAREL versions are not archived, so which activities were excluded before 1 January 2026 stays unknown. Whether 'voor zover die niet vergunningsplichtig zijn' qualifies only horizontal borings or every listed category is not stated, and the archived VLAREL text uses the terms foundation boring, drainage and hand boring only in this provision, without defining them. The disciplines themselves are recorded in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b.","The code of good practice and the duty to avoid groundwater pollution of the first and second sentences of art. 5.53.1.2 are in lk-627f1284-242b-4de1-afbe-aade7b3eae97. For non-classified groundwater extractions and borings, art. 6.9.1.1 has its own recognised-drilling-company rule (lk-c13acc08-3737-4e12-88ab-5babd6f4b188).","LR5 improvement 2026-12-25: split from the compound record lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80; this record states the third sentence of art. 5.53.1.2 (recognised drilling company from 1 January 2015, with its exclusion), now with the VLAREL art. 6, 7°, a) exclusions and the wording before 6 October 2024 (art. 17 of the decree of 21 June 2024). Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.1.2, third sentence (recognised drilling company)."},{"type":"DEPENDS_ON","target":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","evidenceIds":["e2","e4"],"note":"The exception refers to the scope of the drilling-company disciplines of VLAREL art. 6, 7°, a), recorded in that record."}]}
```

## lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72

- inputSha256: `4a72ea24e57f0538ef56d6740434c96ebffac2bac816caa7939d6311a3b88e80`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 2° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that waste containing asbestos fibres or dust, if deposited at places where this is possible under a permit, is treated, packed or covered, taking account of local circumstances, so that no asbestos particles enter the environment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever deposits waste containing asbestos fibres or dust at a place where this is possible under a permit, within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that such waste is treated, packed or covered, taking account of local circumstances, so that no asbestos particles enter the environment.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Only for waste deposited at places where this is possible under a permit ('indien gestort op plaatsen waar zulks met vergunning mogelijk is').","evidenceIds":["e5"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 2° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 2°."}]}
```

## lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80

- inputSha256: `fcbd56c9eb805c65222874e3b4897779d467c3c8f0cfcf998da3e63a02a3134f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4ea15bffa25c283af4b16141 (context), flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (cited), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80","kind":"obligation","title":"VLAREM II art. 5.53.1.2 (groundwater extraction, rubric 53, version from 6 October 2024): a groundwater extraction is built, changed and operated under the code of good practice of annex 5.53.1, avoiding groundwater pollution; since 1 January 2015 drilling, building or changing the well construction and taking an extraction out of service may only be done by a drilling company recognised under VLAREL for the discipline of art. 6, 7°, a), unless the activity is excluded from that discipline's scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"ART. 5.53.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."}],"actor":{"text":"Operator of a classified groundwater extraction and the company that drills or builds it.","evidenceIds":["e2","e3"]},"action":{"text":"Builds, changes and operates the extraction under the annex 5.53.1 code of good practice and avoids groundwater pollution during construction and operation; drilling, well construction or modification and taking out of service is done only by a VLAREL-recognised drilling company.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Activities excluded from the scope of a drilling company under VLAREL art. 6, 7°, a).","evidenceIds":["e3"]}],"timing":[{"text":"Recognised-driller requirement from 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.1.2 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.53 applies to all installations of rubric 53 (art. 5.53.1.1 § 1, p-c72543cbe603ddb9a990141e), which appears to include construction dewatering (subrubric 53.2); the scope of the VLAREL drilling discipline and its exclusions were not checked.","For non-classified extractions see art. 6.9.1.1 (separate proposition of this batch).","LR5 improvement 2026-12-25: split into lk-627f1284-242b-4de1-afbe-aade7b3eae97 (code of good practice, avoiding groundwater pollution) and lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11 (recognised drilling company). The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended version of art. 5.53.1.2 (from 6 October 2024). The original text is kept for history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two rules of art. 5.53.1.2 with different addressees and dates: the code of good practice and the duty to avoid groundwater pollution (first and second sentences) and the recognised drilling company from 1 January 2015 with its exclusion (third sentence). Split by sentence; the original text and history are kept.","successorIds":["lk-627f1284-242b-4de1-afbe-aade7b3eae97","lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11"]}}
```

## lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00

- inputSha256: `9231e9a5451b632f0544c622447ab061086b40cf8341a909d9e06501c92b7d86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00","kind":"obligation","title":"Contained-use biosafety coordinator appointment and oversight","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven."}],"actor":{"text":"User undertaking contained use in the scope of article 5.51.2.2","evidenceIds":["e1","e2"]},"action":{"text":"Appoint a suitably qualified coordinator with relevant experience and sufficient time and resources; coordinator supervises risk assessment and coordinates notifications or applications.","evidenceIds":["e1","e2"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","LR5 improvement 2026-12-25: split into lk-d6490f0a-b94a-4793-a849-f163d1e83caf (appointment of the coordinator by the user) and lk-033af11d-8303-4b6c-994d-0fa73cc8b823 (tasks of the coordinator, second and third paragraphs). Art. 5.51.2.2 (version from 1 August 2006) has the same wording in the dated copy flemish-vlarem-ii-1995-codex-2026-12-13. The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the user's duty to appoint a qualified biosafety coordinator with time and means (first paragraph of art. 5.51.2.2) and part of the coordinator's own tasks (second paragraph), while the ten further tasks of the third paragraph were missing. Split by addressee; the original text and history are kept.","successorIds":["lk-d6490f0a-b94a-4793-a849-f163d1e83caf","lk-033af11d-8303-4b6c-994d-0fa73cc8b823"]}}
```

## lk-ba284db2-2b1b-4861-ab42-f38da7c49b13

- inputSha256: `381c165792b669309e768b4644fe6e1b71dc02ed8a0f0f5b5953ff03e8d0f2b9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","kind":"obligation","title":"Asbestos environmental emission and waste safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt."}],"actor":{"text":"Party using or working with asbestos-containing products or handling asbestos waste","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Reduce and prevent asbestos emissions and waste at source where reasonably possible; prevent release during waste handling, licensed disposal, work and demolition as specified.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Without prejudice to water, soil, groundwater, air pollution and waste-management provisions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately.","LR5 improvement 2026-12-25: split into lk-362cce7c-421a-4576-98a5-b33e47e2c78b (first paragraph) and lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca and lk-39846d18-e072-4eb1-99d1-e9e5fc207613 (second paragraph, points 1° to 4°). The successors state the Part 4 classified-installation scope (art. 3.1.1, § 1). Art. 4.7.0.1 (version from 1 March 2009) has the same wording in the dated copy flemish-vlarem-ii-1995-codex-2026-12-13. The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the general duty of art. 4.7.0.1, § 1, first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) and the four results of its second paragraph (points 1° to 4°: transport and loading of asbestos waste, waste deposited where a permit allows it, work with asbestos-containing products, demolition and removal), each with its own trigger and standard. Split by paragraph and point; the original text and history are kept.","successorIds":["lk-362cce7c-421a-4576-98a5-b33e47e2c78b","lk-9578988e-bd57-4a7b-9312-c82e064d7143","lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72","lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca","lk-39846d18-e072-4eb1-99d1-e9e5fc207613"]}}
```

## lk-d6490f0a-b94a-4793-a849-f163d1e83caf

- inputSha256: `d8e41e2a83aace3864b9753edb24cb4c5b95e2f9ef281cf6cb1495e63045cdcd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (context), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (cited), flemish-vlarem-ii-1995/p-df2e975d65e2473406885f0c (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6490f0a-b94a-4793-a849-f163d1e83caf","kind":"obligation","title":"VLAREM II art. 5.51.2.2, first paragraph (chapter 5.51, contained use of genetically modified and/or pathogenic organisms, installations of rubric 51, version from 1 August 2006): the user appoints a biosafety coordinator, who must have the competences needed to carry out the task, in particular experience in contained use of GMOs and/or pathogenic organisms, and the time and means needed to carry it out","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"ART. 5.51.2.2. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df84cddf1c3fa24c484aeb57","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gebruiker\" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;"}],"actor":{"text":"The user ('gebruiker': any natural or legal person responsible for the contained use of GMOs or pathogenic organisms, art. 1.1.2) of an installation of rubric 51, to which chapter 5.51 applies (art. 5.51.1.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Appoints a biosafety coordinator who has the competences needed to carry out the task, in particular experience in the field of contained use of GMOs and/or pathogenic organisms, and who has the time and means needed to carry out the task.","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.51 of VLAREM II, whose provisions apply to the installations of rubric 51 of the classification list (art. 5.51.1.1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 August 2006.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.51.2.2 in its version from 1 August 2006, without end date, and art. 5.51.1.1 (no start date printed); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 5.51.2.2 as (01/08/2006 - ...) with the same wording. The definition of 'gebruiker' was read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12), under the definitions for genetically modified and/or pathogenic organisms. The authentic Belgian Official Gazette text was not checked.","The coordinator's tasks (second and third paragraphs of art. 5.51.2.2) are in lk-033af11d-8303-4b6c-994d-0fa73cc8b823. The article does not say how the appointment is made or recorded.","LR5 improvement 2026-12-25: split from the compound record lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00; this record states the first paragraph of art. 5.51.2.2 (appointment of a coordinator with the required competence, experience, time and means). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00","evidenceIds":["e2"],"note":"Atomic successor: art. 5.51.2.2, first paragraph (appointment of the biosafety coordinator)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (cited by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

### flemish-vlarem-ii-1995 p-6b841231ef82b75dd3b26f5c (context by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-48dca84373f809b9a8933643 (context by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
ART. 5.49.0.3. (vanaf )
Wasserij
Onverminderd de andere reglementaire voorschriften van toepassing op de wasserij, moet het aangewende wasprocédé een volledige ontsmetting van het linnen en van het wasgoed waarborgen.
```

### flemish-vlarem-ii-1995 p-df84cddf1c3fa24c484aeb57 (cited by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
ART. 5.51.1.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-df2e975d65e2473406885f0c (context by lk-033af11d-8303-4b6c-994d-0fa73cc8b823, lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
ART. 5.51.2.1. (vanaf )
[De gebruiker neemt steeds alle passende maatregelen ter voorkoming van eventuele schadelijke gevolgen van het ingeperkt gebruik van GGO's en pathogene organismen voor de menselijke gezondheid en het leefmilieu. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-ba284db2-2b1b-4861-ab42-f38da7c49b13)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-ba284db2-2b1b-4861-ab42-f38da7c49b13)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-ba284db2-2b1b-4861-ab42-f38da7c49b13)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-4844d8152bb0904ece1d735b (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-39846d18-e072-4eb1-99d1-e9e5fc207613, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72)

```text
§ 3. De informatie die is opgenomen in een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit die de indelingsrubriek 2.3.11 omvat, met uitzondering van wat betrekking heeft op het inert afval, afval uit de winning, de behandeling en de opslag van turf en het niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van categorie A, en met uitzondering van de afvalvoorzieningen vermeld in artikel 5.2.6.10.1, § 3, wordt beschikbaar gesteld aan de bevoegde nationale en communautaire statistische autoriteiten als dat voor statistische doeleinden wordt verlangd. Gevoelige informatie van louter commerciële aard, zoals informatie over zakelijke relaties en kostencomponenten en de omvang van economische mineralenreserves, wordt niet openbaar gemaakt.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-624daf98c9489a69537fac4b (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-e3d742ec1ab40b8a78082527 (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-25bd5f1ab72953fddfa80498 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995 p-4ea15bffa25c283af4b16141 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80)

```text
§ 3. De uitvoeringsplannen en de boorverslagen van de onder vorige §§ 1 en 2 bedoelde waarnemingsbuizen of controle-inrichtingen worden ter beschikking gesteld van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-d0fbf5a8f1bee3c6137112da (cited by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80)

```text
ART. 5.53.1.2. (vanaf 2024-10-06)
De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
```

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
§ 2....
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-4441d9f1112c3df498ac1820 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 16. (vanaf 2024-10-06)
In artikel 5.9.7.1, §1, derde lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “de toezichthoudende overheid” vervangen door de zinsnede “een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL van 19 november 2010,”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5e8126be745febe6a1156c46 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 17. (vanaf 2024-10-06)
In artikel 5.53.1.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 september 2008, 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning” vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-4767af92275d91751b9407fe (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 18. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

