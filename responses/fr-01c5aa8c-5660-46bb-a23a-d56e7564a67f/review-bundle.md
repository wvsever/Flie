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

## lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10

- inputSha256: `84d228290455f226547d0be6e935526739267f11c06ffb99d3c531d7f1c592fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (context), flemish-vlarem-ii-1995/p-d3f9e0a5bf0e10eb91aef969 (cited), flemish-vlarem-ii-1995/p-24c934246efdd847667575d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10","kind":"obligation","title":"Minimum landfill control procedure objectives","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de processen op de stortplaats naar wens verlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is."}],"actor":{"text":"Party responsible for landfill control","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Perform minimum controls to check waste acceptance criteria, landfill processes, environmental protection systems and compliance with permit conditions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34

- inputSha256: `3f4604a6ae07cc973a07546c6ca578730dc5bb36ce8a767c6e489bda19a5d3ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-ed299257eba36b99343b7ab7 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4db1db6bd81d71a385fdb6b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-60d06efefe89d51c62490fb8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5813ef3351198ca1c416a8a7 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-aff5cef37fbb1b3a0e5c659e (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (wording from 8 April 2025): waste water is polluted water that one discards, must discard or intends to discard, except rainwater that has not been in contact with polluting substances and water from drainage; such clean rainwater is rainwater from roofs, car parks, take-off and landing strips, taxiways, vehicle circuits, footpaths and cycle paths, from other paved surfaces not belonging to a classified installation, and from other paved surfaces of a classified installation where its activities put no polluting substances; industrial waste water (bedrijfsafvalwater) is all waste water that is not domestic waste water, cooling water or dewatering water","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"huishoudelijk afvalwater\" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :\n1° normale huishoudelijke activiteiten;\n2° sanitaire installaties;\n3° keukens;\n4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;\n5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:\n1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;\n2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;\n3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e12","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-55b3df298cf7a2ab5c2b3516","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5813ef3351198ca1c416a8a7","quote":"b) aan de definitie ““afvalwater”: het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen” wordt de zinsnede “, en water afkomstig van een drainering” toegevoegd;\nc) tussen de definitie “afvalwater” en de definitie “bedrijfsafvalwater” wordt de volgende definitie ingevoegd:\n“hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:"},{"id":"e14","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5813ef3351198ca1c416a8a7","quote":"d) in de definitie ““bedrijfsafvalwater”: alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater of koelwater” worden de woorden “of koelwater” vervangen door de zinsnede “, koelwater of bemalingswater”;"},{"id":"e15","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"huishoudelijk afvalwater\" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :\n1° normale huishoudelijke activiteiten;\n2° sanitaire installaties;\n3° keukens;\n4° het reinigen van gebouwen"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;"}],"actor":{"text":"Anyone discharging water from a site or yard who must decide whether it is waste water, industrial waste water or clean rainwater under VLAREM II.","evidenceIds":["e2","e4"]},"action":{"text":"Treats as waste water the polluted water that one discards, must discard or intends to discard; treats rainwater that has not been in contact with polluting substances, and water from drainage, as not being waste water; treats as industrial waste water all waste water that is not domestic waste water, cooling water or dewatering water.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Rainwater counts as not having been in contact with polluting substances if it comes from 1° roofs and car parks, take-off and landing strips and taxiways, vehicle circuits, footpaths and cycle paths; 2° other paved surfaces not belonging to a classified installation or activity; or 3° other paved surfaces of a classified installation or activity on which its activities put no polluting substances.","evidenceIds":["e3"]},{"text":"Domestic waste water is waste water that consists only of water from normal household activities, sanitary installations, kitchens, the cleaning of buildings (such as homes, offices, shops, schools and hotels) and launderettes where customers operate the machines themselves.","evidenceIds":["e5"]},{"text":"Waste-water streams of care institutions that meet the conditions of art. 5.49.0.4 are treated as domestic waste water for VLAREM II.","evidenceIds":["e6"]}],"timing":[{"text":"The exclusion of drainage water, the definition of rainwater that has not been in contact with polluting substances and the exclusion of dewatering water from industrial waste water were added by art. 1, 1°, b), c) and d), of the decree of 21 June 2024 and have applied since 8 April 2025.","evidenceIds":["e13","e14","e15"]},{"text":"The current version of art. 1.1.2 starts on 12 December 2026; these definitions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e16","e17"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of 8 April 2025 is that of the wording on waste water, clean rainwater and industrial waste water. The definition of domestic waste water was not changed by that decree and is older; its own start date is not known from the archive.","Definitions only; the discharge rules (VLAREM II chapters 4.2 and 6.2, rubrics 3.x and 53) and municipal or sewer-operator conditions decide where each stream may go. Dewatering water is a separate category (rubric 3.8, lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506, and arts. 4.2.1.1 and 4.2.1.2, lk-f519654b-f34b-43ee-9451-8083497ceba6). Art. 5.49.0.4 was not assessed here.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definitions are unchanged), added the start date of 8 April 2025, removed the statement that no later version was archived, stated what waste water is before its exclusions, quoted the definition of domestic waste water in full and added the rule on care institutions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e13","e14","e15"],"note":"Date on which art. 1, 1°, of the decree of 21 June 2024 entered into force; the definition of domestic waste water is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c

- inputSha256: `569b84ae531249a463cee432df44ddfb3a91c91a522ad011ab549e13d84dddd4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context), flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (cited), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c","kind":"obligation","title":"Environmentally responsible manure disposal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d552c45d03d3b6d875316c0a","versionStart":"2009-03-01","quote":"§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze."}],"actor":{"text":"Party responsible for produced animal manure","evidenceIds":["e1"]},"action":{"text":"Dispose of produced manure in an environmentally responsible manner under the cited nitrate pollution decree and implementing measures.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-d5af63bf-0091-4659-aa09-bda8925bdead

- inputSha256: `a0977ec0cf71f98df178acede1ef9a7878fdbdca55c66bf70f6f42d60097ed20`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (context), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (cited), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5af63bf-0091-4659-aa09-bda8925bdead","kind":"obligation","title":"VLAREM II art. 5.53.2.2 (version from 6 October 2024): in every groundwater extraction, except extraction by vacuum pumps, the groundwater level must always be measurable at rest and in operation; unless the permit states otherwise, every borehole of an extraction with a diameter below 600 mm whose water is not pumped by a surface pump gets a straight, non-deformable observation tube with an inside diameter of at least 18 mm, placed under annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"ART. 5.53.2.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b0742966925110d35627a22","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified groundwater extraction.","evidenceIds":["e2"]},"action":{"text":"Ensures the groundwater level can always be measured, at rest and in operation, and fits each qualifying borehole with an observation tube.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Tube requirement: extraction diameter below 600 mm and water not pumped by an above-ground pump.","evidenceIds":["e3"]}],"exceptions":[{"text":"Extractions by vacuum pumps.","evidenceIds":["e2"]},{"text":"The environmental permit may provide otherwise for the observation tube.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"quantities":[{"text":"Observation tube inside diameter at least 18 mm.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.2.2 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","How this general rule interacts with the specific observation-well rules for construction dewatering (art. 5.53.6.1.2 § 4) was not analysed; vacuum wellpoint systems are excluded by the text.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06

- inputSha256: `d8a14183e2c4f78373ae5d8f712b4c0bfd0dd02d777f0714f0e15fe6639dea9c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a16ab65609c3a35481795600 (context), flemish-vlarem-ii-1995/p-d657040b2ecca8ba919f03ff (cited), flemish-vlarem-ii-1995/p-fcc06d362265375889d07314 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06","kind":"obligation","title":"Archived correction of inadequate cathodic protection","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d657040b2ecca8ba919f03ff","quote":"Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld."}],"actor":{"text":"Party responsible for cathodic protection system","evidenceIds":["e1"]},"action":{"text":"Immediately repair, replace or adjust the system if inspection establishes it fails requirements.","evidenceIds":["e1"]},"timing":[{"text":"Immediately after adverse inspection finding.","evidenceIds":["e1"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-d6747785-faa9-400f-bf81-33b3b0a427aa

- inputSha256: `0da8dcb7a5a576d03aa7d269b860b1462a252f718603d36ed57428f6b0eb22b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a15af5fcf4fa4526fc3c950e (context), flemish-vlarem-ii-1995/p-d72088ade248a1e6b9a11dad (cited), flemish-vlarem-ii-1995/p-9adcde209604bcbb0c2bb8b0 (cited), flemish-vlarem-ii-1995/p-4119e9fadc417568799206d6 (context), flemish-vlarem-ii-1995/p-d1717568c5c18b976e094cc7 (cited), flemish-vlarem-ii-1995/p-78b9ad7a954c5872a2832695 (cited), flemish-vlarem-ii-1995/p-cf1c83f46003809e659f3c55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6747785-faa9-400f-bf81-33b3b0a427aa","kind":"obligation","title":"VLAREM II art. 6.9.1.3 §§ 3-4 (part 6, non-classified boreholes for thermal energy storage, version from 6 October 2024): the pressure in the pipes is monitored automatically, the system shuts down automatically on pressure loss, and a loop whose leak caused the loss is taken out of service under chapter 3 of annex 5.53.1; for installations installed before 1 July 2014 this applies from 1 January 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72088ade248a1e6b9a11dad","versionStart":"2024-10-06","quote":"ART. 6.9.1.3. (vanaf 2024-10-06)\nVoor boringen in het kader van thermische energieopslag in boorgaten gelden volgende bepalingen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1717568c5c18b976e094cc7","versionStart":"2024-10-06","quote":"§3. De druk in de leidingen wordt automatisch gemonitord. Bij drukverlies moet het systeem automatisch uitvallen. Als het drukverlies het gevolg is van een lek in een lus, wordt de lus in kwestie buiten dienst gesteld conform hoofdstuk 3 van bijlage 5.53.1."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78b9ad7a954c5872a2832695","versionStart":"2024-10-06","quote":"§4. Paragraaf 2 en 3 gelden vanaf 1 januari 2015, voor inrichtingen die voor 1 juli 2014 geïnstalleerd werden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9adcde209604bcbb0c2bb8b0","versionStart":"2024-10-06","quote":"De exploitant houdt een verslag daarvan ter inzage van de toezichthouder."}],"actor":{"text":"Not named in §§ 3 and 4, which are worded in the passive; § 1 of the same article addresses the operator (exploitant) of the borehole thermal energy storage system, who keeps the inspection report available to the supervisor.","evidenceIds":["e1","e4"]},"action":{"text":"Monitors pipe pressure automatically, ensures automatic shutdown on pressure loss and decommissions a leaking loop under annex 5.53.1.","evidenceIds":["e2"]},"timing":[{"text":"For installations installed before 1 July 2014, from 1 January 2015.","evidenceIds":["e3"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.9.1.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraphs 1, 2 and 5 (five-yearly expert inspection, antifreeze only after pressure tests, notice to the supervisor two days before drilling) are outside the batch and were read as context only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d72ab8a6-af57-4589-a25f-d358a7c49b22

- inputSha256: `6fa5d68469771d6e7fce622544a5ece7779d29285a2fc624770af178fd14be84`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (cited), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d72ab8a6-af57-4589-a25f-d358a7c49b22","kind":"threshold","title":"Fuel tank separation distances","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72ab8a6af570589a25fd358","versionStart":"2009-03-01","quote":"De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen."}],"actor":{"text":"Party locating tanks within the scope of article 6.5.3.3","evidenceIds":["e1"]},"action":{"text":"Observe prescribed tank clearances from third-party property boundaries, unrelated underground structures and other tanks.","evidenceIds":["e1"]},"quantities":[{"text":"At least 1 m to third-party property boundaries; more than 0.75 m to unrelated underground structures; at least 0.50 m between tanks.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d

- inputSha256: `127f03621adabbb9ff333e233071911a80b17779f0559259226701631b3ee7dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b0b831da3c4246752330e22c (context), flemish-vlarem-ii-1995/p-dc72be728b176b3805d2b9d9 (cited), flemish-vlarem-ii-1995/p-9f53fd27eec3fbe90b761429 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d","kind":"obligation","title":"Monolandfill adverse environmental effects notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc72be728b176b3805d2b9d9","versionStart":"2009-03-01","quote":"§ 6. Indien naar aanleiding van de uitvoering van de nazorgactiviteiten nadelige gevolgen voor het milieu worden ontdekt, stelt de exploitant onverwijld de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij hiervan in kennis. Hij vermeldt ook de aard en het tijdstip van uitvoering van de voorgenomen corrigerende maatregelen. Deze maatregelen, door de exploitant te bekostigen dienen, naargelang het grondwateraspecten betreft of andere aspecten, de goedkeuring van de Openbare Vlaamse Afvalstoffenmaatschappij of van de toezichthoudende overheid te dragen. Indien de exploitant de aldus al of niet gewijzigde maatregelen niet zelf uitvoert of laat uitvoeren binnen de gestelde termijn, kan de Openbare Vlaamse Afvalstoffenmaatschappij de bedoelde maatregelen laten uitvoeren voor rekening van de exploitant."}],"actor":{"text":"Landfill operator conducting aftercare","evidenceIds":["e1"]},"action":{"text":"Immediately notify supervisory authority and OVAM of adverse environmental effects; identify planned corrective measures and timing and obtain the applicable approval; bear costs.","evidenceIds":["e1"]},"conditions":[{"text":"Adverse environmental effects discovered during aftercare.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-dd581538-131f-4379-b027-87c8b8d51c1b

- inputSha256: `fb62f0341619515a6d4aff5154da6fbf44d26a3b373e7ba296c52cb88fbff6b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e36bb5ba682e445a3b4b41e (context), flemish-vlarem-ii-1995/p-dd581538131ff379102787c8 (cited), flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd581538-131f-4379-b027-87c8b8d51c1b","kind":"prohibition","title":"Manure storage outside designated areas","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd581538131ff379102787c8","versionStart":"2009-03-01","quote":"§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden."}],"actor":{"text":"Operator of facility in article 5.9.8.3 scope","evidenceIds":["e1"]},"action":{"text":"Do not spread or store solid animal manure or slurry within the facility outside specially designated storage spaces.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10

- inputSha256: `cf884d300b146ccea014c4a6e891b20e208eb027f2768edd4a411bf921fe40aa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10","kind":"obligation","title":"Extractive waste backfilling for rehabilitation or construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3."}],"actor":{"text":"Party replacing extractive waste in excavated spaces created by surface or underground extraction","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Take appropriate measures to ensure stability, prevent soil and water pollution and monitor the waste and excavated space.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Backfilling for rehabilitation or construction; referenced provisions apply mutatis mutandis.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-d3f9e0a5bf0e10eb91aef969 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:
- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;
- of de processen op de stortplaats naar wens verlopen;
- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;
- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is.
```

### flemish-vlarem-ii-1995 p-24c934246efdd847667575d5 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4b1ad2f235ecee5f845fb190 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-29d2d7beb1c19ebd1607500f (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1fa3e0a0ec8802f8a57443a8 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
```

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-ed299257eba36b99343b7ab7 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-55b3df298cf7a2ab5c2b3516 (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-e4db1db6bd81d71a385fdb6b (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-60d06efefe89d51c62490fb8 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART 70. (vanaf 2024-10-06)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5813ef3351198ca1c416a8a7 (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
ART 1. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 februari 2024, worden in DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (hoofdstuk 2.3, 4.2, 5.3 en 6.2 (oppervlaktewater) en 2.4, 4.3, 5.52, 5.53, 5.54, 5.55 en 6.9 (grondwater)) de volgende wijzigingen aangebracht:
1° onder “ALGEMEEN” worden de volgende wijzigingen aangebracht:
a) aan de definitie ““bemalingswater”: opgepompt grond- en bodemwater” worden de woorden “bij een bemaling” toegevoegd;
b) aan de definitie ““afvalwater”: het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen” wordt de zinsnede “, en water afkomstig van een drainering” toegevoegd;
c) tussen de definitie “afvalwater” en de definitie “bedrijfsafvalwater” wordt de volgende definitie ingevoegd:
“hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.”;
d) in de definitie ““bedrijfsafvalwater”: alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater of koelwater” worden de woorden “of koelwater” vervangen door de zinsnede “, koelwater of bemalingswater”;
e) de definitie ““directe lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater zonder doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
f) de definitie ““indirecte lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater na doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
g) tussen de definitie “indirecte lozing in grondwater” en de definitie “watervoerende laag” wordt de volgende definitie ingevoegd:
“potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;”;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-aff5cef37fbb1b3a0e5c659e (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
2° onder “GRONDWATER” worden een punt 4° tot en met 16° toegevoegd, die luiden als volgt:
”4° nettodebiet of nettovolume: het volume opgepompt grond- of bemalingswater (al dan niet uitgedrukt per tijdseenheid), verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt;
5° drainering: het gravitair capteren en afvoeren van grond- of bodemwater via een ondergrondse constructie;
6° historische drainering: een drainering die is aangelegd voor 1 mei 1999. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als historische drainering beschouwd;
7° bestaande drainering: een drainering die uiterlijk op 7 oktober 2022 zowel aangelegd is als waarvan akte genomen is. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als bestaande drainering beschouwd;
8° nieuwe drainering: een drainering die na 7 oktober 2022 aangelegd is;
9° infiltratievoorziening: een voorziening voor de opvang van water die geledigd wordt door de insijpeling van het opgevangen water in de bodem en de ondergrond, waarbij het water in de infiltratievoorziening niet in permanente verbinding staat met oppervlaktewater;
10° proefbemaling: pompproef die specifiek voor een bemaling is;
11° proefpomping: putproef of pompproef;
12° pompproef: tijdelijke onttrekking uit een of meer putten, al dan niet gecombineerd met terugbrenging in de ondergrond, waarbij metingen van debiet, peil, kwaliteit of zettingen worden uitgevoerd om de geohydrologische karakteristieken van de ondergrond te bepalen;
13° putproef: tijdelijke onttrekking uit een individuele grondwaterwinning om de maximale capaciteit van een winningsput en het specifieke debiet te bepalen;
14° huishoudelijke doeleinden: gebruiksdoeleinden zoals die voorkomen bij normale huishoudelijke activiteiten bij particuliere wooneenheden;
15° kunstmatig aanvullen van grondwater: het doen toenemen van de hoeveelheid grondwater, al dan niet met de bedoeling om dat grondwater later terug te winnen, als gevolg van menselijke werkzaamheden die tot doel of gevolg hebben dat de natuurlijke aanvulling en infiltratie verhogen. Het kunstmatig aanvullen van grondwater is een actieve aanvulling waarbij een pomp, een installatie of ander materiaal wordt ingezet;
16° droogleggingsproject via regelbare constructie: ingrepen aan of de inzet van ondergrondse of bovengrondse regelbare constructies om een seizoensgebonden of permanente peilverlaging te realiseren. Onder regelbare constructies vallen beweegbare installaties waarmee het peil van een waterloop gestuurd wordt, zoals een pompgemaal of een stuw;”.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-d41b909d-fbb5-43bf-96f0-c94dff5ecb34)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-481470b23c2c3003af4328e0 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-d552c45d03d3b6d875316c0a (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-d0fbf5a8f1bee3c6137112da (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
ART. 5.53.1.2. (vanaf 2024-10-06)
De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
```

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (cited by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (context by lk-d5af63bf-0091-4659-aa09-bda8925bdead)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-a16ab65609c3a35481795600 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
De ondergrondse kabels naar de anoden (positieve geleiders) moeten met bijzondere zorg worden geïnstalleerd, teneinde beschadiging van de isolatie te voorkomen, omdat aan deze elektrode snelle corrosie kan (zal) optreden.
Voor het aansluiten van voedingskabels op de kathodisch te beschermen tank, geldt verder hetzelfde als voor het aansluiten van meetdraden (cfr. 3.2.3.).
3.4. FUNCTIONELE CONTROLE EN ONDERHOUD
3.4.1. Criteria
Nadat de installatie is ingeschakeld moet worden nagegaan of deze doelmatig functioneert. Hiertoe
kunnen worden bepaald:
- potentiaal van de ondergrondse tank,
- beschermstroom,
- goede werking van de isolatie stukken,
- afwezig zijn van nadelige interferenties op andere ondergrondse constructies.
De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming.
In TABEL 3 zijn de grenswaarden van de potentiaal van verschillende metalen tén opzichte van de koper/kopersulfaat en de standaard waterstof (SHE) referentie-elektroden opgenomen. Een volledige bescherming wordt pas bereikt als op alle delen van de tank of de ondergrondse structuur de potentiaal gelijk is aan of negatiever is dan de waarden voor de bovengrens; voor aluminium geldt bovendien dat de potentiaal niet negatiever mag zijn dan de in Tabel 3 vermelde ondergrens.
Een te negatieve potentiaal moet hoe dan ook vermeden worden, omdat anders de uitwendige bekleding kan loskomen. Hierdoor kan de goede werking van de kathodische bescherming verloren gaan.
Tabel 3 Grenswaarden van de KB beschermingspotentiaal (in Volt)
Metaal of Legering | Koper/kopersulfaat (verzadigd) | Standaard waterstof-elektrode (SHE)
Staal/ijzer
bovengrens in:
* aërobe bodem | 0,85 | 0,53
* anaërobe bodem | 0,95 | 0,63
Koper/koperlegeringen
```

### flemish-vlarem-ii-1995 p-d657040b2ecca8ba919f03ff (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
bovengrens | -0,25 | + 0,07
Aluminium
bovengrens | 0,95 | 0,62
ondergrens | 1,20 | 0,88
Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld.
3.4.2. Potentiaalmeting
De potentiaal van de ondergrondse metalen opslagtank wordt gemeten m.b.v. een gecalibreerde referentie -elektrode en een hoog-ohmige millivoltmeter.
Teneinde een voldoend nauwkeurige meting te kunnen uitvoeren moet de millivoltmeter normaliter een ingangsimpedantie bezitten van minstens 1 megaohm en geschikt zijn voor metingen in het veld.
De onnauwkeurigheid van de potentiaalaflezing Doet alleszins kleiner zijn dan 2% en de meter moet regelmatig op zijn nauwkeurigheid worden onderzocht.
De keuze van de referentie-elektrode voor de potentiaalmeting is in principe vrij. Veelal wordt voor metingen in de grond echter de (verzadigde) koper/kopersulfaat elektrode gebruikt, alhoewel de calomel elektrode (kwik/kwikchloride) of de zilver/zilver-chloride elektrode meer precies zijn (doch vaak ook minder robuust). De bevoegde corrosiedeskundige of het bevoegde corrosiebureau zal zorg dragen voor een regelmatige ijking van de referentie-elektrode (i.e. ten opzichte van de standaard waterstofelektrode) en voor de controle van de goede werking (minstens maandelijks). Een logboek van deze controles zal worden bijgehouden. Referentie-elektroden die een afwijking van meer dan 20 mV (koper/kopersulfaat) of 10 mV (calomel of zilver/zilver-chloride) t.o.v. de theoretische waarde vertonen zullen niet meer worden gebruikt. Theoretische waarden voor de verschillende referentieelektroden t.o.v. de standaard waterstof elektrode bij 25°C(SHE) worden gegeven in TABEL 4.
Tabel 4: Referentie-elektrode potentialen t.o.v. SHE (25°C)
Electrode | Potentiaal (in Volt vs.SHE)
Calomel (0,1 molair KCI) | + 0,334
Calomel (1 molair KCI) | + 0,280
Calomel (verzadigd KCI) | + 0,242
Zilver/Zilverchloride (0,1 molair KCI) | + 0,288
Zilver/Zilverchloride (1 molair KCI) | + 0,235
Zilver/Zilverchloride (3,6 molair KCI) | +0,211
Koper/Kopersulfaat (verzadigd CuS04) | + 0,32
Bij de meting van de potentiaal van een ondergrondse opslagtank dient de referentie-elektrode zo dicht mogelijk bij de tank te worden geplaatst. Tevens moet met het spanningsverlies in de bodem worden gerekend. In het algemeen blijkt het voldoende de referentie-elektrode recht boven de tank aan het grondoppervlak te plaatsen (Figuur 4). Een bruikbare methode voor het bepalen van het spanningsverlies is het voor korte tijd uitschakelen van de KB installatie. De toelaatbare onderbrekingsduur is afhankelijk van de zgn. depolarisatie, die o.m. door milieuomstandigheden wordt bepaald. Onder extreme omstandigheden (bv. zandgrond met hoge weerstand) moet die beperkt blijven tot max. 1 seconde per minuut.
```

### flemish-vlarem-ii-1995 p-fcc06d362265375889d07314 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
Afgezien van de verplichte controles, is het een goede praktijk bij wijze van onderhoud de KB installatie regelmatig te inspecteren: bv. een jaarlijkse inspectie bij installaties gelegen op rustige plaatsen, d.w.z. waar niet gegraven of gebouwd wordt, en een halfjaarlijkse inspectie -zonodig vakerop plaatsen met veel bouw- of graafwerk, evenals in die gevallen waarin de continuïteit van de kathodische bescherming, bv. door zwerfstromen, wordt bedreigd.
Figuur 4: Bepaling van de potentiaal van een ondergrondse opslagtank. (niet opgenomen)
BIJLAGE 5.20.2. (vanaf )
[… (opgeh. B.V.R. 23 april 2004, art. 13, I: 30 juni 2004)]
BIJLAGE 5.51.1. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.2. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.4. (tab 4.2) (vanaf )
Tabel 4.2 : Technische karakteristieken, veiligheidsuitrusting en werkpraktijken in animalaria
De onderstaande criteria zijn van toepassing op dierenverblijven voor genetisch gemodificeerde dieren en voor dieren die op experimentele wijze geïnfecteerd werden met pathogene en/of genetisch gemodificeerde micro-organismen of organismen.
Het animalarium is een gebouw of een aparte zone in een gebouw voorzien van lokalen of installaties die gebruikt worden voor huisvesting en manipulatie van proefdieren, inclusief andere lokalen of installaties zoals kleedkamers, douches, autoclaven, zones voor opslag van voeder, enz. In het bioveiligheidsdossier en in de toelating is het nodig in voorkomend geval de criteria te vermelden die enerzijds betrekking hebben op het animalarium als geheel en anderzijds op de lokalen of installaties die gebruikt worden voor huisvesting of manipulatie van proefdieren (verzorging, staalname, chirurgische ingrepen, necropsie enz.).
4.2.1 Inrichting en technische karakteristieken
Maatregelen | Inperkingsniveau
A1 | A2 | A3 | A4
1 | het animalarium is gescheiden van de andere werkzones in hetzelfde gebouw of is in een afzonderlijk gebouw gelegen | niet vereist | vereist | vereist | vereist
2 | toegang via sas | niet vereist | aanbevolen | vereist | vereist (met drie compartimenten)
3 | vergrendelbare toegangsdeur(en) | vereist | vereist | vereist | vereist
4 | zelfsluitende toegangsdeur(en) | niet vereist | vereist | vereist | vereist
5 | vaste ramen | niet vereist | niet vereist, maar aanbevolen om te sluiten tijdens de proefneming | vereist | vereist (en onbreekbaar)
```

### flemish-vlarem-ii-1995 p-a15af5fcf4fa4526fc3c950e (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§10. Voor inrichtingen die voor 1 juli 2025 zijn geïnstalleerd, gelden de bepalingen van dit artikel vanaf 1 juli 2035.
```

### flemish-vlarem-ii-1995 p-d72088ade248a1e6b9a11dad (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
ART. 6.9.1.3. (vanaf 2024-10-06)
Voor boringen in het kader van thermische energieopslag in boorgaten gelden volgende bepalingen:
```

### flemish-vlarem-ii-1995 p-9adcde209604bcbb0c2bb8b0 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§1. De boringen worden gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. Daarbij wordt nagekeken of het systeem en de beveiliging correct werken. Ook worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven. De exploitant houdt een verslag daarvan ter inzage van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4119e9fadc417568799206d6 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§2. Alleen als alle druktesten, vermeld in hoofdstuk 3 van bijlage 5.53.1, die bij dit besluit is gevoegd, het bestaan van lekken uitsluiten, kan er aan het water antivriesmiddel worden toegevoegd. Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen wijzigen of aanvullen, zoals bepaald in artikel 5.55.2.7, §2, van dit besluit. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De samenstelling van het antivriesmiddel en de mengverhouding met het water worden ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d1717568c5c18b976e094cc7 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§3. De druk in de leidingen wordt automatisch gemonitord. Bij drukverlies moet het systeem automatisch uitvallen. Als het drukverlies het gevolg is van een lek in een lus, wordt de lus in kwestie buiten dienst gesteld conform hoofdstuk 3 van bijlage 5.53.1.
```

### flemish-vlarem-ii-1995 p-78b9ad7a954c5872a2832695 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§4. Paragraaf 2 en 3 gelden vanaf 1 januari 2015, voor inrichtingen die voor 1 juli 2014 geïnstalleerd werden.
```

### flemish-vlarem-ii-1995 p-cf1c83f46003809e659f3c55 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§ 5. De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van thermische energieopslag in boorgaten worden uitgevoerd of dat een of meer leidingen of putten bij die systemen worden gewijzigd of buiten dienst worden gesteld.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-b0b831da3c4246752330e22c (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
§ 5. Het goedgekeurde nazorgplan maakt deel uit van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de stortplaats.
```

### flemish-vlarem-ii-1995 p-dc72be728b176b3805d2b9d9 (cited by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
§ 6. Indien naar aanleiding van de uitvoering van de nazorgactiviteiten nadelige gevolgen voor het milieu worden ontdekt, stelt de exploitant onverwijld de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij hiervan in kennis. Hij vermeldt ook de aard en het tijdstip van uitvoering van de voorgenomen corrigerende maatregelen. Deze maatregelen, door de exploitant te bekostigen dienen, naargelang het grondwateraspecten betreft of andere aspecten, de goedkeuring van de Openbare Vlaamse Afvalstoffenmaatschappij of van de toezichthoudende overheid te dragen. Indien de exploitant de aldus al of niet gewijzigde maatregelen niet zelf uitvoert of laat uitvoeren binnen de gestelde termijn, kan de Openbare Vlaamse Afvalstoffenmaatschappij de bedoelde maatregelen laten uitvoeren voor rekening van de exploitant.
```

### flemish-vlarem-ii-1995 p-9f53fd27eec3fbe90b761429 (context by lk-dc72be72-8b17-4b38-a5d2-b9d9a7c49b1d)

```text
ART. 5.9.1.2. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-9e36bb5ba682e445a3b4b41e (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.8.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-dd581538131ff379102787c8 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

