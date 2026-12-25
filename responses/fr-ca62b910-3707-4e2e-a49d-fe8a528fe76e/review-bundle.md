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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 }
]
```

## lk-30176799-236d-4fc3-9e1a-a75e5bc21060

- inputSha256: `cd675832eddae1656588a4ed413dd4e4c326d35b2b4660b3fd4f414cd9c5e2e2`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5dacc4afd2541b163b4e696f (context), flemish-permit-government-decree-2015/p-88a64c4a9ca61c7bc4baa5e4 (cited), flemish-permit-government-decree-2015/p-a4e8f44ff7cf038b07219e43 (cited), flemish-permit-government-decree-2015/p-3251a060db8bd37f70862c11 (cited), flemish-permit-government-decree-2015/p-de682da48f662371f2f96359 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30176799-236d-4fc3-9e1a-a75e5bc21060","kind":"threshold","title":"Historical (notification route ended 1 March 2026): Omgevingsvergunningsbesluit addendum B35 (notification of constructions in seaport areas, version from 3 November 2026), quoting art. 5, §§ 1 and 4, of the notification decree (an article repealed from 1 March 2026 by the government decree of 6 February 2026; such constructions now fall only under the exemption of arts. 4.1 and 4.4 of the permit-free acts decree, on its own conditions): for acts notified before 1 March 2026, constructions that are not buildings or paving and serve the existing industry and business could be notified instead of permitted if within 50 m of a mainly permitted or deemed-permitted building or paving, at most 20 m high, at most 300 m² together with other exempt and notified constructions, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all parcel boundaries, without reducing access for emergency vehicles, and the acts lay within the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp, not in front of the building line, without deforestation and not contrary to planning rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° het betreft geen gebouwen of verhardingen;\n2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;\n3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;\n4° de constructies zijn niet hoger dan twintig meter;\n5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a4e8f44ff7cf038b07219e43","versionId":"1552757","versionStart":"2026-11-03","quote":"1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;\n2° ze liggen niet voor de rooilijn;\n3° ze gaan niet gepaard met een ontbossing;\n4° ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3251a060db8bd37f70862c11","versionId":"1552757","versionStart":"2026-11-03","quote":"Nee. De constructie mag niet gemeld worden."},{"id":"e5","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e6","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn"},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."}],"actor":{"text":"Person who notified constructions (not buildings or paving) serving the existing industry and business in a seaport area before 1 March 2026.","evidenceIds":["e1","e6"]},"action":{"text":"Could use the notification route instead of a permit only if all listed conditions were met; acts notified before 1 March 2026 are still handled under the procedural rules valid on the date of notification.","evidenceIds":["e1","e3","e4","e6"]},"conditions":[{"text":"Inside the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the decree of 2 March 1999; not in front of the building line; no deforestation; not contrary to planning rules (art. 5, § 4, as printed by the form).","evidenceIds":["e3"]},{"text":"Not buildings or paving; serving the existing industry and business; erected within 50 m of a mainly permitted or deemed-permitted building or mainly permitted or deemed-permitted paving; at most 20 m high; exempt and notified constructions together at most 300 m²; at least 30 m from a residential area in the broad sense and from a spatially vulnerable area other than a park area, and 5 m from all parcel boundaries; access for emergency vehicles including fire engines not reduced (art. 5, § 1, as printed by the form).","evidenceIds":["e1","e2","e4"]},{"text":"Art. 6 of the notification decree (chapter 2, arts. 2 to 6) excluded from the notification route acts conflicting with urban-development regulations, spatial implementation plans, plans of aanleg, parcelling permits or the express conditions of environmental permits; acts on parcels with provisionally or definitively protected monuments or in protected landscapes, townscapes or archaeological sites; acts in a delimited riverbank zone or in the 5 m strip from the top of the bank of classified watercourses; and acts in front of the building line or in a setback zone.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Art. 2, 2°, of the Flemish Government decree of 6 February 2026 repealed art. 5 of the notification decree; that decree entered into force on 1 March 2026, and acts notified before that date are handled under the procedural rules valid on the date of notification (art. 3).","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"50 m, 20 m, 300 m², 30 m, 5 m.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum B35, mechanically labelled by the index, in the version dated from 3 November 2026. The addendum still prints art. 5 of the notification decree ('meldingsbesluit') as an extract; a form that prints a repealed article does not restore it.","In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 (including art. 5) are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026; that repeal, its transitional rule and the report to the government are recorded in lk-25165a94-d2ef-4f27-bdb1-3edc581a73df. Art. 6 itself is not listed as repealed, but it governs only chapter 2, whose notification articles 2 to 5 are repealed. The art. 6 quotes stop before characters the extraction replaced.","The current rule is not stated here: art. 4.1 of the permit-free acts decree (Codex Vlaanderen version from 1 March 2026), recorded in lk-c17b50d2-b4b1-440b-9288-16437ee1fc81, exempts such constructions with seaport limits (50 m, 20 m, 300 m² per project zone, 30 m and 5 m) that match the figures of this addendum; those conditions now matter only as exemption conditions, under the wording of arts. 4.1 and 4.4, not of the form. Art. 4.4 of the permit-free acts decree (Codex Vlaanderen version from 24 August 2024) sets general conditions that differ from old art. 5, § 4 as printed by the form: the acts lie in an industrial area in the broad sense, not in front of the building line and not in a zone of the ecological infrastructure network, involve no deforestation, do not conflict with planning prescriptions, and the rainwater falling on them is not drained off the site. The limits of arts. 4.1 to 4.4 outside seaport areas are in lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.","Whether specific works of a company need a permit, a notification or nothing is a question for the client and its architect; Flie should not decide it.","LR5 improvement 2026-12-25: split from lk-fda7d3ee-533a-48b4-973b-f492ba8f0040, which joined the constructions route of art. 5, § 1 (addendum B35) and the paving route of art. 5, § 2 (addendum B36), each with its own conditions and limits; this successor holds the constructions route, is framed as history, keeps the park-area and 'mainly permitted or deemed-permitted' qualifiers and adds the art. 6 exclusions.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fda7d3ee-533a-48b4-973b-f492ba8f0040","evidenceIds":["e1","e3"],"note":"Atomic successor: addendum B35, old art. 5, §§ 1 and 4 (constructions in seaport areas), historical."}],"lifecycle":{"state":"HISTORICAL","reason":"Art. 5 of the notification decree of 16 July 2010, whose seaport constructions route addendum B35 prints, was repealed from 1 March 2026 by art. 2, 2°, of the Flemish Government decree of 6 February 2026; only acts notified before that date are handled under the old procedural rules. Such constructions now fall only under the exemption of arts. 4.1 and 4.4 of the permit-free acts decree, on its own conditions (lk-c17b50d2-b4b1-440b-9288-16437ee1fc81); that record was not created as a successor of this one, so no successor edge is claimed."}}
```

## lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc

- inputSha256: `4973890d79690610cadf03ba7062e041bb98c455aa8edf0ddb540c3a56bd3e2e`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-3251a060db8bd37f70862c11 (context), flemish-permit-government-decree-2015/p-de682da48f662371f2f96359 (cited), flemish-permit-government-decree-2015/p-7ee9afad90facb1f3318e1bd (cited), flemish-permit-government-decree-2015/p-c0dc845b480bb675770c833f (cited), flemish-permit-government-decree-2015/p-e85be1157b0ea4657f16c6c1 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc","kind":"threshold","title":"Historical (notification route ended 1 March 2026): Omgevingsvergunningsbesluit addendum B36 (notification of paving in seaport areas, version from 3 November 2026), quoting art. 5, §§ 2 and 4, of the notification decree (an article repealed from 1 March 2026 by the government decree of 6 February 2026; such paving now falls only under the exemption of arts. 4.2 and 4.4 of the permit-free acts decree, on its own conditions): for acts notified before 1 March 2026, laying or extending paving that serves the existing industry and business could be notified instead of permitted if a special land-use plan or spatial implementation plan exists for the place, the paving lies within 50 m of a mainly permitted or deemed-permitted building or paving, exempt and notified paving together cover at most 500 m² and at most 100% of the already permitted paving area, it lies at least 10 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 3 m from all parcel boundaries, and the acts lay within the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp, not in front of the building line, without deforestation and not contrary to planning rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;\n2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;\n3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;\n5° de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-7ee9afad90facb1f3318e1bd","versionId":"1552757","versionStart":"2026-11-03","quote":"§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:\n1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;\n2° ze liggen niet voor de rooilijn;\n3° ze gaan niet gepaard met een ontbossing;\n4° ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0dc845b480bb675770c833f","versionId":"1552757","versionStart":"2026-11-03","quote":"Deze afstand moet minstens 10 meter bedragen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-7ee9afad90facb1f3318e1bd","versionId":"1552757","versionStart":"2026-11-03","quote":"De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0dc845b480bb675770c833f","versionId":"1552757","versionStart":"2026-11-03","quote":"Nee. De constructie mag niet gemeld worden."},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen"},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn"},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."}],"actor":{"text":"Person who notified the laying or extension of paving serving the existing industry and business in a seaport area before 1 March 2026.","evidenceIds":["e1","e8"]},"action":{"text":"Could use the notification route instead of a permit only if all listed conditions were met; acts notified before 1 March 2026 are still handled under the procedural rules valid on the date of notification.","evidenceIds":["e1","e3","e6","e8"]},"conditions":[{"text":"Inside the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the decree of 2 March 1999; not in front of the building line; no deforestation; not contrary to planning rules (art. 5, § 4, as printed by the form).","evidenceIds":["e3"]},{"text":"Serving the existing industry and business; a special land-use plan or spatial implementation plan exists for the place; within 50 m of a mainly permitted or deemed-permitted building or mainly permitted or deemed-permitted paving; exempt and notified paving together at most 500 m² and at most 100% of the already permitted paving area; at least 10 m from a residential area in the broad sense and from a spatially vulnerable area other than a park area, and 3 m from all parcel boundaries (art. 5, § 2, as printed by the form).","evidenceIds":["e1","e2","e4","e5","e6"]},{"text":"Art. 6 of the notification decree (chapter 2, arts. 2 to 6) excluded from the notification route acts conflicting with urban-development regulations, spatial implementation plans, plans of aanleg, parcelling permits or the express conditions of environmental permits; acts on parcels with provisionally or definitively protected monuments or in protected landscapes, townscapes or archaeological sites; acts in a delimited riverbank zone or in the 5 m strip from the top of the bank of classified watercourses; and acts in front of the building line or in a setback zone.","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"Art. 2, 2°, of the Flemish Government decree of 6 February 2026 repealed art. 5 of the notification decree; that decree entered into force on 1 March 2026, and acts notified before that date are handled under the procedural rules valid on the date of notification (art. 3).","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"50 m, 500 m², 100%, 10 m, 3 m.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum B36, mechanically labelled by the index, in the version dated from 3 November 2026. The addendum still prints art. 5 of the notification decree ('meldingsbesluit') as an extract; a form that prints a repealed article does not restore it.","In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 (including art. 5) are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026; that repeal, its transitional rule and the report to the government are recorded in lk-25165a94-d2ef-4f27-bdb1-3edc581a73df. Art. 6 itself is not listed as repealed, but it governs only chapter 2, whose notification articles 2 to 5 are repealed. The art. 6 quotes stop before characters the extraction replaced.","The current rule is not stated here: art. 4.2 of the permit-free acts decree (Codex Vlaanderen version from 1 March 2026), recorded in lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, exempts such paving with seaport limits (50 m, 500 m² per project zone and 100%, 10 m and 3 m) that match the figures of this addendum; those conditions now matter only as exemption conditions, under the wording of arts. 4.2 and 4.4, not of the form. Art. 4.4 of the permit-free acts decree (Codex Vlaanderen version from 24 August 2024) sets general conditions that differ from old art. 5, § 4 as printed by the form: the acts lie in an industrial area in the broad sense, not in front of the building line and not in a zone of the ecological infrastructure network, involve no deforestation, do not conflict with planning prescriptions, and the rainwater falling on them is not drained off the site. The limits of arts. 4.1 to 4.4 outside seaport areas are in lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.","Whether specific works of a company need a permit, a notification or nothing is a question for the client and its architect; Flie should not decide it.","LR5 improvement 2026-12-25: split from lk-fda7d3ee-533a-48b4-973b-f492ba8f0040, which joined the constructions route of art. 5, § 1 (addendum B35) and the paving route of art. 5, § 2 (addendum B36), each with its own conditions and limits; this successor holds the paving route, is framed as history, keeps the park-area and 'mainly permitted or deemed-permitted' qualifiers and adds the art. 6 exclusions.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fda7d3ee-533a-48b4-973b-f492ba8f0040","evidenceIds":["e1","e2"],"note":"Atomic successor: addendum B36, old art. 5, §§ 2 and 4 (paving in seaport areas), historical."}],"lifecycle":{"state":"HISTORICAL","reason":"Art. 5 of the notification decree of 16 July 2010, whose seaport paving route addendum B36 prints, was repealed from 1 March 2026 by art. 2, 2°, of the Flemish Government decree of 6 February 2026; only acts notified before that date are handled under the old procedural rules. Such paving now fall only under the exemption of arts. 4.2 and 4.4 of the permit-free acts decree, on its own conditions (lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6); that record was not created as a successor of this one, so no successor edge is claimed."}}
```

## lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15

- inputSha256: `83e80b8a16abcf85aeba800d6015ec9c254d381b183b7061680ad6ee3cc72efa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca7f21a152c058004e5ce48e (context), flemish-vlarem-ii-1995/p-5f9540d15d9cedbbc9d285a4 (cited), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-87dba1673d142c76dea8391f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15","kind":"obligation","title":"VLAREM II art. 5.2.2.3bis.4 (installations of subrubric 2.2.3, d): storage and pretreatment of cuttings awaiting useful application): operations on the site are run so that storage and pretreatment are controlled, with the biological processes stopped or limited enough to exclude any odour nuisance or soil contamination, and so that pretreatment is matched to the final processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"De bedrijfsvoering op het terrein moet zo zijn dat :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"2° de voorbehandeling is afgestemd op de uiteindelijke verwerking."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-a2813122220ef653add589ed","versionId":"1553161","versionStart":"2026-11-03","quote":"opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:"}],"actor":{"text":"Operator of an installation of subrubric 2.2.3, d) of the classification list, to which subsection 5.2.2.3bis applies (art. 5.2.2.3bis.1). The article is worded impersonally ('De bedrijfsvoering op het terrein moet zo zijn') and names no party; the operator running the site is the implied addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Runs operations on the site so that (1) storage and pretreatment are controlled, with the biological processes stopped or at least limited to the extent that any form of odour nuisance or soil contamination is excluded, and (2) the pretreatment is matched to the final processing.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The installation falls under subrubric 2.2.3, d) of the classification list (art. 5.2.2.3bis.1): storage and pretreatment of cuttings (maaisel) awaiting useful application, with a storage capacity graded in annex 1 (version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.2.2.3bis.4 is shown in its version from 25 July 2009. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-d5d4c8ffd78e9f46337a5337) shows the same text and lists that version as current ('25/07/2009 - ...'). The Belgian Official Gazette text was not compared.","Within the same subsection, only cuttings from the management of verges and nature areas may be accepted in the installation (art. 5.2.2.3bis.3, p-05b6664667a3b6df1bce17d5); that admission rule is not part of this record.","Actor may be implicit: the article names no party.","LR5 improvement 2026-12-25: scope of subsection 5.2.2.3bis (subrubric 2.2.3, d), art. 5.2.2.3bis.1 and annex 1) stated with its passages, actor and title made specific, and the version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20

- inputSha256: `c713b81a81774079be83eb14541af611d6e138c25c75d586f60568ac3c38c06a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (cited), flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20","kind":"obligation","title":"VLAREM II art. 5.53.6.1.5 (construction dewatering): the required groundwater lowering is not kept longer than needed for the project phase; if the project is idle for more than four weeks through unforeseen circumstances, the dewatering is adjusted on the basis of an action plan approved by an expert and kept available for the supervisor, without prejudice to art. 6 of the Environmental Permit Decree of 25 April 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"ART 5.53.6.1.5. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"Operator of a dewatering of subrubric 53.2 (dewatering technically necessary for carrying out works or laying utilities), to which subsection 5.53.6.1 applies (art. 5.53.6.1.1). The article is worded passively and names no party.","evidenceIds":["e1","e3","e5"]},"action":{"text":"(1) At all times, keeps the required lowering of the groundwater level no longer than needed for the phase the project for which the dewatering was installed is in (first paragraph). (2) Only in the case of the condition below, adjusts the dewatering judiciously on the basis of an action plan approved by an expert, and keeps that action plan available to the supervisor (second paragraph).","evidenceIds":["e3","e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for carrying out works or laying utilities (annex 1, version from 3 November 2026).","evidenceIds":["e1","e5"]},{"text":"Trigger for limb (2) only: the project for which the dewatering is needed lies idle for more than four weeks through unforeseen circumstances. Limb (1) does not depend on this condition.","evidenceIds":["e4"]}],"exceptions":[{"text":"Not classified, so outside subrubric 53.2, when located outside protection zone type III: a dewatering technically necessary for the full completion of works or the laying of utilities (or carried out for an archaeological preliminary investigation), with a pumped flow of less than 1000 m³ per day and less than 10,000 m³ per year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up (annex 1, rubric 53, exception d.).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Limb (2) threshold: an unforeseen standstill of more than four weeks; exactly four weeks does not trigger it.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.53.6.1.5 is shown in its version 'vanaf 2025-04-08'. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-d352e3741225042b87b71233) shows the same text in that version. The Belgian Official Gazette text was not compared.","Subrubric 53.2 was read in annex 1 to VLAREM II, rubrics 46-56, version from 3 November 2026 (flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03); the archived later version from 26 September 2027 has the same rubric 53 exception text and the same subrubric 53.2 description. The classes of subrubric 53.2 depend on the net pumped volume, the daily volume and the drawdown; they are not restated here.","The second paragraph is without prejudice to art. 6 of the Environmental Permit Decree of 25 April 2014. In the archived Codex copy of that decree (flemish-permit-decree-2014, version from 3 November 2020, p-a988ff2ba70d9badaf727b30), art. 6 forbids carrying out or operating a project subject to a permit duty without a prior environmental permit, or a project subject to a notification duty without a prior express or tacit acknowledgement. The expert-approved action plan is neither a permit nor an acknowledgement and does not replace one.","Which experts qualify ('een deskundige') is not defined in this passage.","Flie's planning data could flag a long standstill to the office as a reminder; it cannot decide whether the circumstances were unforeseen.","LR5 improvement 2026-12-25: the unconditional phase-duration limit (first paragraph) and the conditional adjustment with the plan kept available to the supervisor (second paragraph) are stated as separate limbs; the cross-reference to art. 6 of the Environmental Permit Decree now states that article's content; subrubric 53.2 and the rubric 53 non-classification exception added from annex 1; version note updated to the 13 December 2026 Codex copy. The formal review recorded for the earlier digest no longer binds this text and is set to null.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f

- inputSha256: `69086881bce61b681cf46e203a39f3572b1067a29b3cf82c4ab8368ef854b4fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (cited), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f","kind":"obligation","title":"VLAREM II art. 5.2.6.1.1 (section 5.2.6, installations of rubric 2.3.11 collecting or depositing extractive waste): the necessary measures are taken so that extractive waste is managed without danger to human health and without processes or methods that could harm the environment, and to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c5e2a5a45a94fd15d9c439f","versionStart":"2008-08-25","quote":"De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"}],"actor":{"text":"Operator of an installation of rubric 2.3.11 of the classification list, to which section 5.2.6 applies (art. 5.2.6.0.1 § 1). The article is worded passively ('De nodige maatregelen moeten worden getroffen') and names no party.","evidenceIds":["e1","e2"]},"action":{"text":"Takes the necessary measures so that extractive waste is managed without danger to human health and without using processes or methods that could harm the environment, in particular without risk to water, air, soil, fauna and flora, without causing noise or odour nuisance and without damaging the landscape or valuable areas; also takes the necessary measures to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site, in solid form, in solution, in suspension or in liquid state, for the periods set in the rubric (annex 1, version from 3 November 2026).","evidenceIds":["e2","e3"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-a8a22a22b85641ae2b2e1a99) shows the same text and lists that version as current ('25/08/2008 - ...'). The Belgian Official Gazette text was not compared.","Rubric 2.3.11 lists its own exclusions (among others waste not directly resulting from prospecting, extraction and treatment of minerals, offshore waste, certain water injections, and unpolluted soil); they were not restated here. Art. 5.2.6.0.1 § 2 and the transitional art. 5.2.6.10.1 § 3 do not list art. 5.2.6.1.1 among the provisions they disapply.","Actor may be implicit: the article names no party.","LR5 improvement 2026-12-25: scope of section 5.2.6 (rubric 2.3.11, art. 5.2.6.0.1 § 1 and annex 1) stated with its passages; actor, title and action made specific to the text ('to prohibit' abandonment and uncontrolled discharge or disposal); version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11

- inputSha256: `07e2ed263a57b28a6112a6d4e57da4419a5debc9f8e599c0b11e43243d7371c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88d50218094b45b687def22d (context), flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (cited), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (cited), flemish-vlarem-ii-1995/p-977d0bb92564b6a656f2c82c (context), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11","kind":"obligation","title":"VLAREM II art. 5.2.6.8.1 § 4 (section 5.2.6, extractive waste facilities of rubric 2.3.11): the amount of the financial security provided in favour of OVAM is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit; not for inert waste, peat waste or non-hazardous non-inert waste unless deposited in a category A facility, nor for facilities closed under the transitional rule of art. 5.2.6.10.1 § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d7defa094e03fc58186a852","versionStart":"2008-08-25","quote":"§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06bc6914fb616f546c4d46ce","versionStart":"2008-08-25","quote":"§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."}],"actor":{"text":"Not named by the text: § 4 is passive ('wordt periodiek aangepast') and § 1 only requires that a financial security be provided in favour of OVAM. Section 5.2.6 governs installations of rubric 2.3.11 (art. 5.2.6.0.1 § 1); that the adjustment falls on their operator is a reading, not a statement of the text.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The amount of the guarantee is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1).","evidenceIds":["e2"]},{"text":"The guarantee is the financial security that § 1 requires in favour of OVAM, as referred to in art. 5.2.4.7.1, before work starts in which waste is stacked or deposited in a waste facility.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.2.6.8.1 does not apply to inert waste and to waste from the extraction, treatment and storage of peat (art. 5.2.6.0.1 § 2, first paragraph), nor to non-hazardous non-inert waste (second paragraph), unless the waste is deposited in a category A waste facility.","evidenceIds":["e4","e6"]},{"text":"Transitional rule (art. 5.2.6.10.1 § 3): 'artikel 5.2.6.8, § 1, § 3 en § 4' does not apply to waste facilities that stopped accepting waste before 1 May 2006, or that are completing closure procedures in accordance with the applicable Community or national legislation or with programmes approved by OVAM, and that were effectively closed by 31 December 2010.","evidenceIds":["e5"]}],"timing":[{"text":"Periodically.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-8e251c5ab9734f1e54b103ff) shows the same text of § 4 and lists art. 5.2.6.8.1 in that version as current ('25/08/2008 - ...'); arts. 5.2.6.0.1 and 5.2.6.10.1 are likewise listed from 25 August 2008. The Belgian Official Gazette text was not compared.","Art. 5.2.6.10.1 § 3 refers to 'artikel 5.2.6.8, § 1, § 3 en § 4'. Subsection 5.2.6.8 (financial security) contains only art. 5.2.6.8.1 in the archived copies, so the reference is read as art. 5.2.6.8.1; the text does not say so. Whether the 31 December 2010 closure date also qualifies the first alternative (stopped accepting waste before 1 May 2006) is not settled by the wording.","The exclusions are also stated in the exception records lk-955c4ae9-f763-45cb-b948-e178b8d51c15 (art. 5.2.6.0.1 § 2, first paragraph), lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16 (second paragraph) and lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a (art. 5.2.6.10.1 § 3). The amount of the security (art. 5.2.4.7.1) and how often 'periodiek' means were not worked out here. The passage index labels the second paragraph of art. 5.2.6.0.1 § 2 (p-e2bda0b5ecc44a133874b14b) as art. 5.2.6.5.1; in the archived text it follows the first paragraph of § 2 directly, before art. 5.2.6.1.1.","LR5 improvement 2026-12-25: scope of section 5.2.6 (art. 5.2.6.0.1 § 1), the § 1 security in favour of OVAM, and the exclusions of art. 5.2.6.0.1 § 2 (both paragraphs) and art. 5.2.6.10.1 § 3 added with their passages; actor now states that the text names no party; title made specific; version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-6dceb359-6d94-45eb-be46-82adb8d51c00

- inputSha256: `c2e35053613078af26598b1725ee6bb46f22d627b668aeecbf6cea87dcf34439`
- dependencyDigests: `{"lk-2459b341-61ec-4221-8c61-a9434a0eebd4": "8327f13111da98652c1752542474f339368cfbe67448b44099ff468e483d59d2"}`
- passages: flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (context), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (cited), flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (cited), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (context), flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6dceb359-6d94-45eb-be46-82adb8d51c00","kind":"exception","title":"VLAREM II art. 5.30.1.2 (section 5.30.1, installations of subrubrics 20.3.5, 30.2.1° and 30.9): the distance rule of art. 5.30.0.2 § 1, 2° (no class 1 installation with business buildings or storage areas less than 100 m from a residential area) applies unless the permit provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dceb3596d9425eb3e4682ad","quote":"[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-440a23799222a08235b5ab85","quote":"[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."}],"actor":{"text":"Operator of an installation of subrubric 20.3.5, 30.2.1° or 30.9 of the classification list, to which section 5.30.1 applies (art. 5.30.1.1).","evidenceIds":["e1","e2"]},"action":{"text":"Applies the distance rule of art. 5.30.0.2 § 1, 2°: an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 may not be operated if its business buildings or storage areas lie less than 100 m from a residential area (woongebied).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation falls under subrubric 20.3.5, 30.2.1° or 30.9 (art. 5.30.1.1).","evidenceIds":["e2"]},{"text":"The rule referred to is a prohibition for installations classified in class 1 under the subrubrics listed in art. 5.30.0.2 § 1, which names 30.2 and 30.9 but not 20.3.5.","evidenceIds":["e3"]}],"exceptions":[{"text":"The permit may provide otherwise (art. 5.30.1.2).","evidenceIds":["e1"]},{"text":"The prohibitions of art. 5.30.0.2 § 1 do not apply to existing installations or parts of them (art. 5.30.0.2 § 2).","evidenceIds":["e5"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995). Arts. 5.30.1.1 and 5.30.1.2 carry no version date there; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) has the same text. The Belgian Official Gazette text was not compared.","The distance prohibition itself, with the chapter scope (art. 5.30.0.1), the definition of residential area and existing installation (art. 1.1.2), and the siting exemptions for acquired rights to operate (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2), is stated in lk-2459b341-61ec-4221-8c61-a9434a0eebd4. That record also states the art. 5.30.1.2 permit deviation as one of its exceptions; this record holds it as a separate exception record.","Whether the class 1 condition of art. 5.30.0.2 § 1 also limits the rule for subrubric 20.3.5, which § 1 does not list, is not settled by the text.","LR5 improvement 2026-12-25: scope of section 5.30.1 (art. 5.30.1.1) and the content of the referenced distance rule (art. 5.30.0.2 § 1, 2°, class 1, 100 m from a residential area, not for existing installations under § 2) stated with their passages; title and actor made specific; typed EXCEPTION_TO edge to the record holding the prohibition added.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-2459b341-61ec-4221-8c61-a9434a0eebd4","evidenceIds":["e1","e2"],"note":"For installations of section 5.30.1 (art. 5.30.1.1), art. 5.30.1.2 lets the permit provide otherwise than the distance prohibition of art. 5.30.0.2 § 1, 2° stated in the target."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000008

- inputSha256: `5546dfad99ccbb8a78124c4f6eb33eff66a4b518bcce25add4b78974b7f64353`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (cited), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (cited), flemish-vlarem-ii-1995/p-cc20f27e612dd841b7d38e48 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (context), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (cited), flemish-vlarem-ii-1995/p-430f24d433e7ee5afaa98390 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (context), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-c102f23fcde897b56dab7d1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000008","kind":"obligation","title":"VLAREM II art. 4.1.1.1 (general siting rule for class 3 installations): unless the relevant chapters provide otherwise, a class 3 installation may be operated only where its location is compatible with the general and supplementary urban-planning prescriptions of the approved regional plan, a spatial implementation plan or another land-use plan; not for class 3 installations that form part of a class 1 or class 2 installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d5140be6ee69c7640a2aee3","quote":"Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.\nDeze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3308133f00125722077959d6","quote":"Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4bd7e81b3c7c82088b1a2b02","quote":"De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid."}],"actor":{"text":"Operator of class 3 installation.","evidenceIds":["e1"]},"action":{"text":"Operates the class 3 installation only where its location (inplantingsplaats) is compatible with the general and supplementary urban-planning prescriptions laid down in the approved regional plan (gewestplan), a spatial implementation plan or another land-use plan.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3 installation; the provisions of part 4 apply to the whole environmental-technical unit (art. 4.1.0.1).","evidenceIds":["e1","e8"]}],"exceptions":[{"text":"A different provision in the relevant chapters prevails ('Behoudens afwijkende bepaling in de desbetreffende hoofdstukken').","evidenceIds":["e1"]},{"text":"Not applicable to class 3 installations that form part of a class 1 or class 2 installation.","evidenceIds":["e1"]},{"text":"Acquired right to operate, new installations (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation or a permitted change to it where they would prevent the right to operate obtained from a granted permit or notification, nor at renewal of that permit; siting rules that apply only because the classification list or a land-use or spatial implementation plan changed do not apply to a new change limited to at most 100 % of the operation permitted on the date the amending provisions took effect.","evidenceIds":["e2","e3","e4"]},{"text":"Existing installations (art. 3.2.1.1, version from 31 March 2012; art. 3.2.2.2, version from 23 February 2017): the same acquired-right exemption applies to an existing installation or a permitted change to it and at renewal; siting rules do not apply to a change of an existing installation limited to at most 100 % of the operation permitted on 1 January 1993 or, for siting rules that apply only because the classification list or a plan changed, of the operation permitted on the date the amending provisions took effect.","evidenceIds":["e2","e5","e6","e7"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 4.1.1.1 carries no version date; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-f6d96e4abfbcec11df6d0cdc) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2 speak of 'inplantingsregels'. That art. 4.1.1.1 is such a siting rule follows from its section heading ('Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse') and its content; the text does not say so in terms. Which chapters of part 5 contain a different provision was not surveyed.","The general and supplementary urban-planning prescriptions of the plans referred to were not read.","LR5 improvement 2026-12-25: section heading (siting rule) and the acquired-right and change exemptions for siting rules of arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2 added with their passages; part 4 scope (art. 4.1.0.1) added; title made specific; version note updated to the 13 December 2026 Codex copy. The formal review recorded for the earlier digest no longer binds this text and is set to null.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000012

- inputSha256: `3e9f2140f589cdd790f27b824789fb078068abd3c21a6cdc93886868a3ddec38`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0f8751ab16284b58f536996 (cited), flemish-vlarem-ii-1995/p-dd4ee618825e515070a40fb4 (cited), flemish-vlarem-ii-1995/p-f53d399332bc46ddc64a3cc9 (context), flemish-vlarem-ii-1995/p-1f3aa5cf59605956421f68a5 (context), flemish-vlarem-ii-1995/p-4889078d61a81e4103043f63 (cited), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000012","kind":"obligation","title":"VLAREM II art. 5.2.4.3.4 §§ 2-3 (category 3 landfills): in accordance with the approved design plan, the preparatory groundworks are carried out as the first of the preparatory infrastructure works, comprising clearing, levelling, profiling and compacting the site in accordance with the approved work plan, under the supervision of an expert accepted by the supervising authority who attests their conformity in a report","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4ee618825e515070a40fb4","quote":"§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4889078d61a81e4103043f63","quote":"[§ 1. Overeenkomstig de resultaten van de hydrogeologische studie en de stabiliteitsstudie wordt voor categorie 3 stortplaatsen, voor de aanvang van de inrichting van de stortplaats een inrichtingsplan opgesteld door een een door de toezichthoudende overheid aanvaarde deskundige en ter goedkeuring voorgelegd aan de toezichthoudende overheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"§ 2. Overeenkomstig het goedgekeurde inrichtingsplan worden achtereenvolgens de volgende voorbereidende infrastructuurwerken uitgevoerd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"1. voorbereidende grondwerken;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"De uitvoering van de verschillende werken gebeurt onder toezicht van een een door de toezichthoudende overheid aanvaarde deskundige. Deze deskundige stelt na afloop een rapport op waarin hij de conformiteit van de uitgevoerde werken aan het goedgekeurde inrichtingsplan attesteert. Dit rapport wordt bezorgd aan de toezichthoudende overheid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"categorie 3: stortplaats voor inerte afvalstoffen"}],"actor":{"text":"Operator of a category 3 landfill (landfill for inert waste) of section 5.2.4 (art. 5.2.4.0.1). §§ 2 and 3 are worded passively and name no party; that the works fall on the operator is a reading, not a statement of the text.","evidenceIds":["e2","e3","e6"]},"action":{"text":"As the first of the preparatory infrastructure works carried out in order under the approved design plan (inrichtingsplan), carries out the preparatory groundworks, which comprise clearing, levelling, profiling and compacting the site in accordance with the approved work plan (werkplan), under the supervision of an expert accepted by the supervising authority; that expert afterwards draws up a report attesting the conformity of the works with the approved design plan, which is sent to the supervising authority.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Category 3 landfill: art. 5.2.4.3.4 § 1 concerns category 3 landfills, for which a design plan drawn up by an accepted expert is submitted for approval to the supervising authority before the landfill is laid out.","evidenceIds":["e2"]},{"text":"Section 5.2.4 applies to installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1, version from 20 September 2013); in rubric 2.3.6 (annex 1, version from 3 November 2026), category 3 is the landfill for inert waste.","evidenceIds":["e6","e7"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 5.2.4.3.4 carries no version date and its text was replaced by the decree of 13 July 2001; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-b47a1b9ec16843eac83b8d44) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Category 1 and 2 landfills have their own groundwork rule in art. 5.2.4.3.3 § 3 (version from 23 February 2017, p-0ce1e44d660912ead0f3a75b), without the reference to the approved work plan; it is not part of this record. The other works of § 2 (closing layer, landfill dykes) and the definitive approval in the report of art. 5.2.4.3.1 § 2 are not restated here.","§ 3 refers to the approved 'werkplan' while § 2 refers to the approved 'inrichtingsplan'; the text does not explain the difference.","LR5 improvement 2026-12-25: limited to category 3 landfills (§ 1) within the section 5.2.4 scope (art. 5.2.4.0.1, rubric 2.3.6); the duty is now based on § 2 (order of works, expert supervision and conformity report) read with the § 3 description of the groundworks; title and actor made specific; version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000013

- inputSha256: `e059c7bf4e1580ebcc8e499113e85a06e196bf1f4c557d37de5dec7b3df466d7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-97120ba53f3d710efb9274d1 (context), flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (cited), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context), flemish-vlarem-ii-1995/p-337827fe9dae6d188f07784f (context), flemish-vlarem-ii-1995/p-01029e15d16140f16eb77eac (cited), flemish-vlarem-ii-1995/p-be04d3b20dba75e729fa86ff (context), flemish-vlarem-ii-1995/p-45d850d575a5309bdf13ea51 (context), flemish-vlarem-ii-1995/p-fcd145bacb30f3341b9b5ba3 (cited), flemish-vlarem-ii-1995/p-690ddb1a389381c4c106eca6 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000013","kind":"obligation","title":"VLAREM II art. 5.3.1.2 (chapter 5.3, section 5.3.1 urban wastewater): a wastewater treatment installation of subrubric 3.6 is designed, adapted, built, operated and maintained so that it keeps working satisfactorily under all normal local weather conditions, taking seasonal fluctuations in load into account in the design, and so that representative samples can be taken of the incoming wastewater and of the treated effluent before discharge into the receiving surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01beb889e46389217186c73a","quote":"Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:\n1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;\n2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01029e15d16140f16eb77eac","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcd145bacb30f3341b9b5ba3","quote":"Afdeling 5.3.1. Stedelijk afvalwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:"}],"actor":{"text":"Operator of a wastewater treatment installation of subrubric 3.6 of the classification list (chapter 5.3 applies to rubric 3 installations, art. 5.3.0.1). The article is worded passively and names no party.","evidenceIds":["e1","e2"]},"action":{"text":"Designs, adapts, builds, operates and maintains the installation (1) so that it can keep functioning satisfactorily under all normal local weather conditions, taking seasonal fluctuations in the load into account when designing it, and (2) so that representative samples can be obtained of the incoming wastewater and of the effluent of the treated wastewater before it is discharged into the receiving surface water.","evidenceIds":["e1"]},"conditions":[{"text":"Installation of subrubric 3.6 (wastewater treatment installations, including discharge of the effluent and dewatering of the related sludge; annex 1, version from 3 November 2026), within chapter 5.3, which applies to rubric 3 installations (art. 5.3.0.1); the article stands in section 5.3.1 'Stedelijk afvalwater'.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 5.3.1.2 carries no version date; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-fc5ae246d845335aba395ea3) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Art. 5.3.1.2 stands in section 5.3.1 'Stedelijk afvalwater' (urban wastewater) but names subrubric 3.6 as a whole; whether it also binds treatment installations for industrial wastewater classified under subrubric 3.6 is not settled by the text.","The article sets design and operating requirements, including that representative sampling is possible; it sets no sampling or monitoring frequency.","LR5 improvement 2026-12-25: chapter scope (art. 5.3.0.1), section heading and subrubric 3.6 added with their passages; the action now keeps the seasonal load fluctuations in the design and the sampling of influent and treated effluent before discharge into the receiving surface water; title made specific; version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."]}
```

## lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6

- inputSha256: `507826e14ba04a448fcf0fe135754eeffc674d80d5fb6e52047f63fbabb83415`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "21819d9528987ca27617e027b14c199afd8d80c253bdc17943b72f13779d03db"}`
- passages: flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-government-decree-2015/p-b2b305f72801aa9e877a501e (cited), flemish-permit-government-decree-2015/p-953d71056089535ed79a5b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 11 (version from 23 October 2020): subject to art. 17, §§ 3 and 4, of the Environmental Permit Decree (no simplified procedure where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required under art. 31), the simplified permit procedure applies to limited changes of classified installations (art. 12), to classified installations consisting only of temporary installations or activities (DABM art. 5.1.1, 11°) and changes to them, to installations that became permit-bound through a change of the classification list, to changes adding only a class 3 rubric, to extensions consisting only of temporary installations, to projects of urban-planning works listed in art. 13, to retail projects of at most 20,000 m² net sales area, to vegetation changes, and to mixed projects meeting the cumulative conditions of art. 14","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;\nb) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;\nc) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;\nd) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;\ne) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :\n1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);\n2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.\n3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;\n4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°."}],"actor":{"text":"Permit applicant and competent authority for an environmental permit application in Flanders.","evidenceIds":["e1"]},"action":{"text":"Apply the simplified permit procedure to the listed categories of applications instead of the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"For projects only about the operation of classified installations: limited changes (art. 12), installations consisting only of temporary installations or activities and changes to them, installations that became subject to a permit through a change of the classification list, changes adding only a class 3 rubric, and extensions consisting only of temporary installations.","evidenceIds":["e2"]},{"text":"For projects only about urban-planning works, parcelling of land or adjusting a parcelling permit: the projects listed in art. 13 or changes to them.","evidenceIds":["e3"]},{"text":"For projects only about permit-bound retail activities: a net sales area of at most 20,000 m² (point 3°).","evidenceIds":["e7"]},{"text":"For projects only about permit-bound vegetation changes under arts. 9bis, § 7, and 13, §§ 4 and 5, of the nature conservation decree of 21 October 1997 (point 4°).","evidenceIds":["e8"]},{"text":"For projects combining at least two permit duties of art. 5, 1°, of the decree of 25 April 2014: the projects listed in art. 14 or changes to them (point 5°). Art. 14 (version from 1 August 2018) applies the simplified procedure only if every component meets its own criterion: the operation falls under art. 11, 1°, a), b) and d), the urban-planning works under art. 13, the retail activities under art. 11, 3°, and the vegetation changes under art. 11, 4°.","evidenceIds":["e4","e9"]}],"exceptions":[{"text":"Art. 17, § 3, of the decree of 25 April 2014: the simplified procedure does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment.","evidenceIds":["e1","e5"]},{"text":"Art. 17, § 4, of the decree of 25 April 2014: the simplified procedure does not apply to projects for which a municipal council decision on the construction, change, relocation or abolition of a municipal road is required under art. 31.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 11 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 17 of the decree of 25 April 2014 was read in its version from 1 September 2019 (Codex version 1382418, the only version of that article in the archive); the § 3, 3°, quote stops before the reference to art. 36ter, § 3, of the nature conservation decree. Art. 14 of this decree was read in its version from 1 August 2018. DABM art. 5.1.1, 11° (definition of temporary installations), art. 31 of the decree of 25 April 2014 and arts. 12 and 13 of this decree are not restated here.","LR5 improvement 2026-12-25: the art. 17, §§ 3 and 4, exclusions are now quoted from the archived decree of 25 April 2014 and stated as exceptions, points 3° and 4° of art. 11 and the cumulative conditions of art. 14 are stated, and a DEPENDS_ON relationship to lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4 (art. 17, §§ 2 to 4) is added.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e1","e5","e6"],"note":"Art. 11 applies the simplified procedure in accordance with art. 17, § 2, and subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."}]}
```

## lk-fda7d3ee-533a-48b4-973b-f492ba8f0040

- inputSha256: `c388277fd6c4491a6f470a4577981d91609ec721b01c54567827b364877c4531`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5dacc4afd2541b163b4e696f (context), flemish-permit-government-decree-2015/p-88a64c4a9ca61c7bc4baa5e4 (cited), flemish-permit-government-decree-2015/p-a4e8f44ff7cf038b07219e43 (cited), flemish-permit-government-decree-2015/p-3251a060db8bd37f70862c11 (cited), flemish-permit-government-decree-2015/p-de682da48f662371f2f96359 (cited), flemish-permit-government-decree-2015/p-7ee9afad90facb1f3318e1bd (cited), flemish-permit-government-decree-2015/p-c0dc845b480bb675770c833f (cited), flemish-permit-government-decree-2015/p-e85be1157b0ea4657f16c6c1 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fda7d3ee-533a-48b4-973b-f492ba8f0040","kind":"threshold","title":"Omgevingsvergunningsbesluit addenda B35 and B36 (notification in seaport areas, version from 3 November 2026), quoting art. 5 §§ 1, 2 and 4 of the notification decree (an article repealed from 1 March 2026 by the government decree of 6 February 2026; the same acts are now permit-free under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree): in the seaports of Ostend, Zeebrugge, Ghent and Antwerp, constructions other than buildings or paving serving existing industry may be notified instead of permitted if within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² together with other exempt and notified constructions, at least 30 m from residential and spatially vulnerable areas and 5 m from all boundaries, without reducing access for emergency vehicles; paving may be notified within 50 m, with a special or spatial implementation plan, at most 500 m² and 100% of the permitted paving area, at least 10 m from residential and spatially vulnerable areas and 3 m from boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° het betreft geen gebouwen of verhardingen;\n2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;\n3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;\n4° de constructies zijn niet hoger dan twintig meter;\n5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a4e8f44ff7cf038b07219e43","versionId":"1552757","versionStart":"2026-11-03","quote":"1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;\n2° ze liggen niet voor de rooilijn;\n3° ze gaan niet gepaard met een ontbossing;\n4° ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;\n2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;\n3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;\n5° de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3251a060db8bd37f70862c11","versionId":"1552757","versionStart":"2026-11-03","quote":"Nee. De constructie mag niet gemeld worden."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0dc845b480bb675770c833f","versionId":"1552757","versionStart":"2026-11-03","quote":"Deze afstand moet minstens 10 meter bedragen."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-7ee9afad90facb1f3318e1bd","versionId":"1552757","versionStart":"2026-11-03","quote":"De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying constructions or paving serving existing industry in a seaport area.","evidenceIds":["e1","e4"]},"action":{"text":"Uses the notification route instead of a permit only if all listed conditions are met.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Location inside the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp, not in front of the building line, no deforestation, not contrary to planning rules.","evidenceIds":["e3"]},{"text":"Constructions: not buildings or paving, within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² with other exempt and notified constructions, 30 m from residential and vulnerable areas and 5 m from boundaries, access for emergency vehicles maintained.","evidenceIds":["e1","e2","e6"]},{"text":"Paving: special or spatial implementation plan exists, within 50 m, at most 500 m² and 100% of the permitted paving area, 10 m from residential and vulnerable areas, 3 m from boundaries.","evidenceIds":["e4","e5","e7","e8"]}],"exceptions":[{"text":"Art. 5 of the notification decree was repealed by art. 2 of the Flemish Government decree of 6 February 2026, in force 1 March 2026, so the notification route printed by the form no longer exists for notifications from that date; acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification. The form text is kept here as the history of those conditions.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Constructions: 50 m, 20 m, 300 m², 30 m, 5 m. Paving: 50 m, 500 m², 100%, 10 m, 3 m.","evidenceIds":["e1","e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form quotes art. 5 §§ 1, 2 and 4 of the notification decree ('meldingsbesluit'). In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-72979cee-72b3-41bc-a522-72c4120461fc). These form versions, dated from 3 November 2026, still print the article as an extract from that decree. Since 10 December 2026 the repealing decree is archived (flemish-notification-acts-amendment-decree-2026-02-06) and summarised in lk-72979cee-72b3-41bc-a522-72c4120461fc: arts. 2 to 5 of the notification decree are repealed from 1 March 2026 (acts notified before that date are handled under the procedural rules valid on the date of notification). The seaport acts of old art. 5 are now only exempt, under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree (Codex Vlaanderen version from 1 March 2026), whose seaport limits for constructions (50 m, 20 m, 300 m² per project zone, 30 m and 5 m) and paving (50 m, 500 m² per project zone and 100%, 10 m and 3 m) match the figures of these forms; the forms' notification route is outdated and these conditions now matter only as exemption conditions, under the wording of arts. 4.1 to 4.4, not of the form. Art. 4.4 of the permit-free acts decree (Codex Vlaanderen version from 24 August 2024) sets general conditions that differ from old art. 5, § 4 as printed by the form: the acts lie in an industrial area in the broad sense, not in front of the building line and not in a zone of the ecological infrastructure network, involve no deforestation, do not conflict with planning prescriptions, and the rainwater falling on them is not drained off the site. The limits of arts. 4.1 to 4.4 outside seaport areas are in lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.","LR5 improvement 2026-12-25: split into lk-30176799-236d-4fc3-9e1a-a75e5bc21060 (addendum B35, constructions, historical) and lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc (addendum B36, paving, historical); this record is kept as history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two routes from two addenda and two paragraphs of old art. 5 of the notification decree, each with its own conditions and limits: constructions (art. 5, § 1, addendum B35) and paving (art. 5, § 2, addendum B36); both routes ended on 1 March 2026. Original meaning and history are kept.","successorIds":["lk-30176799-236d-4fc3-9e1a-a75e5bc21060","lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-5dacc4afd2541b163b4e696f (context by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B34 Advies hulpverleningszone (brandweer)
1
Voeg het vooradvies van de hulpverleningszone toe, in voorkomend geval aangevuld met een beschrijving van de wijze waarop u met de geformuleerde opmerkingen bent omgegaan.
```

### flemish-permit-government-decree-2015 p-88a64c4a9ca61c7bc4baa5e4 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B35 Melding constructies in zeehavengebied (niet zijnde gebouwen of verhardingen)
1
Vul dit addendum in voor elke constructie waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de constructies zijn niet hoger dan twintig meter;
5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden.
```

### flemish-permit-government-decree-2015 p-a4e8f44ff7cf038b07219e43 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe constructie?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde constructies?
De grondoppervlakte van de vergunningsvrije en gemelde constructies samen is niet groter dan 300 vierkante meter.
m2
4
Wat is de afstand van de nieuwe constructie tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
5
Wat is de afstand van de nieuwe constructie tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-3251a060db8bd37f70862c11 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de hoogte van de nieuwe constructie?
De constructie mag niet hoger zijn dan 20 meter.
m
7
Ligt de nieuwe constructie volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-de682da48f662371f2f96359 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B36 Melding verhardingen in zeehavengebied
1
Vul dit addendum in voor elke verharding waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-notification-acts-decree-2010-07-16 p-4e2a308ddba84d3b1e4f77d3 (context by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc)

```text
(2)<BVR 2022-11-25/07, art. 23, 012; Inwerkingtreding : 01-01-2023>
(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-faca9d0c88ea1099bd6b3730 (cited by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc)

```text
Art. 6.[4 De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is.]4
De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook.
----------
(1)<BVR 2013-07-12/34, art. 2, 003; Inwerkingtreding : 01-09-2013>
(2)<BVR 2014-05-16/42, art. 13.1.52, 005; Inwerkingtreding : 01-01-2015>
(3)<BVR 2015-02-27/14, art. 8, 006; Inwerkingtreding : 01-05-2015>
(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>
(5)<BVR 2019-04-26/48, art. 94, 010; Inwerkingtreding : 01-01-2019>
HOOFDSTUK 3. - Indienings- en betekeningswijze van de melding
```

### flemish-notification-acts-decree-2010-07-16 p-3418c190f7df04916ac1757f (context by lk-30176799-236d-4fc3-9e1a-a75e5bc21060, lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc)

```text
Art. 7.
<Opgeheven bij BVR 2015-11-27/29, art. 662, 009; Inwerkingtreding : 23-02-2017>
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-permit-government-decree-2015 p-7ee9afad90facb1f3318e1bd (cited by lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe verharding?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is niet groter dan 500 vierkante meter.
m2
4
Wat is de grondoppervlakte van de bestaande vergunde en vergund geachte verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen.
m2
5
Wat is de afstand van de nieuwe verharding tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 3 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-c0dc845b480bb675770c833f (cited by lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de afstand van de nieuwe verharding tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 10 meter bedragen.
m
7
Ligt de nieuwe verharding volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-e85be1157b0ea4657f16c6c1 (context by lk-5dde66aa-8c74-4075-ae8a-8186a18c84dc, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B37 Melding gebouwen in zeehavengebied
1
Vul dit addendum in voor elk gebouw waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5 §3. Voor het oprichten van gebouwen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw ligt binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de vergunningsvrije en gemelde gebouwen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de gebouwen;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan één bouwlaag en dan twintig meter;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2.
```

### flemish-vlarem-ii-1995 p-ca7f21a152c058004e5ce48e (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-5f9540d15d9cedbbc9d285a4 (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 4. (vanaf 2009-07-25)
De bedrijfsvoering op het terrein moet zo zijn dat :
1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;
2° de voorbehandeling is afgestemd op de uiteindelijke verwerking.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-87dba1673d142c76dea8391f (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.5. | a) | | niet-gevaarlijke slibs, met een opslagcapaciteit van:
2.2.5. | a) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | O
2.2.5. | a) | | 2° | | | | | meer dan 1 ton tot en met 25 ton | | | | | | 2 | M,O,T | A | | B
2.2.5. | | | 3° | | | | | meer dan 25 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | b) | | gevaarlijke slibs, met een opslagcapaciteit van:
2.2.5. | b) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | A
2.2.5. | b) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | c) | | afgewerkte olie, met een opslagcapaciteit van:
2.2.5. | c) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | A
2.2.5. | c) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | d) | | organische oplosmiddelen, met een opslagcapaciteit van:
2.2.5. | d) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | G,O,T | | | A
2.2.5. | d) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | G,M,O,T | A | M2 | B
2.2.5. | e) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.5. | e) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T
2.2.5. | e) | | 2° | | | | | meer dan 1 ton tot en met 25 ton | | | | | | 2 | M,O,T | A | | B
2.2.5. | | | 3° | | | | | meer dan 25 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | f) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.5. | f) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T
2.2.5. | f) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-1995 p-88d50218094b45b687def22d (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 3. De berekening van de financiële zekerheid, vermeld in § 1, wordt gemaakt op basis van :
1° de waarschijnlijke invloed van de afvalvoorziening op het milieu. Daarbij wordt in het bijzonder rekening gehouden met de categorie van de voorziening, de kenmerken van het afval en het toekomstige gebruik van het gerehabiliteerde terrein;
2° de veronderstelling dat onafhankelijke en deugdelijk gekwalificeerde derde partijen de noodzakelijke rehabilitatiewerkzaamheden zullen beoordelen en uitvoeren.
```

### flemish-vlarem-ii-1995 p-6d7defa094e03fc58186a852 (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning.
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-06bc6914fb616f546c4d46ce (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :
1° alle verplichtingen die voortvloeien uit de vergunning, inclusief bepalingen voor na de sluiting, worden nagekomen;
2° op elk moment middelen beschikbaar zijn voor de rehabilitatie van het terrein dat door de afvalvoorziening is aangetast, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist volgens de vergunning.
```

### flemish-vlarem-ii-1995 p-977d0bb92564b6a656f2c82c (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 2. De Openbare Vlaamse Afvalstoffenmaatschappij kan overeenkomstig artikel 5.2.4.7.2 aanspraak maken op de financiële zekerheid, vermeld in § 1.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (cited by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (cited by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (cited by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-cc20f27e612dd841b7d38e48 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.8.4. (vanaf )
[... (opgeh. B.V.R. 2 april 2004, art. 8, I: 14 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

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

### flemish-vlarem-ii-1995 p-430f24d433e7ee5afaa98390 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
Afdeling 4.1.5. [Algemene informatieplicht (verv. BVR 7 juni 2013, art. 68, I: 20 september 2013)]
4.1.5.1.
4.1.5.1. (03/11/2026 - ...)
4.1.5.2.
4.1.5.2. (23/02/2017 - ...)
4.1.5.3.
4.1.5.3. (20/09/2013 - ...)
4.1.5.4.
4.1.5.4. (24/06/2021 - ...)
4.1.5.5.
4.1.5.5. (23/02/2017 - ...)
Afdeling 4.1.6. Beheer van afvalstoffen en van buiten bedrijf gestelde installaties
4.1.6.1.
4.1.6.1. (23/02/2017 - ...)
4.1.6.2.
4.1.6.2. (23/02/2017 - ...)
4.1.6.3.
4.1.6.3. (23/02/2017 - ...)
4.1.6.4.
4.1.6.4. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-c102f23fcde897b56dab7d1f (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 2.7.0.3. (vanaf )
(ing. B.V.R. 24 maart 1998, art. 5) ] [... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-d0f8751ab16284b58f536996 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 2. Overeenkomstig het goedgekeurde inrichtingsplan worden achtereenvolgens de volgende voorbereidende infrastructuurwerken uitgevoerd:
1. voorbereidende grondwerken;
2. indien niet van nature aanwezig: het aanbrengen van de afsluitlaag;
3. voor stortplaatsen in ophoging: het aanbrengen van de stortdijken.
De uitvoering van de verschillende werken gebeurt onder toezicht van een een door de toezichthoudende overheid aanvaarde deskundige. Deze deskundige stelt na afloop een rapport op waarin hij de conformiteit van de uitgevoerde werken aan het goedgekeurde inrichtingsplan attesteert. Dit rapport wordt bezorgd aan de toezichthoudende overheid. De definitieve goedkeuring van de inrichting van de stortplaats wordt opgenomen in het proces-verbaal, zoals bedoeld in artikel 5.2.4.3.1 § 2.
```

### flemish-vlarem-ii-1995 p-dd4ee618825e515070a40fb4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
[§ 4. De afsluitlaag
De afsluitlaag omvat een geologische barrière. De bodem en zijkanten van de stortplaats moeten bestaan uit een minerale laag die voldoet aan voorschriften inzake doorlatendheid en dikte, die te zamen een niveau van bescher­ming (K) van bodem, grondwater en op­pervlaktewater moeten garanderen dat tenminste gelijk­waardig is aan het niveau dat bereikt wordt met een slecht doorlatende laag van 1 meter dikte en een K-waarde die kleiner dan of gelijk dan 1,0 x 10-7 m/s;
De homogene slecht doorlatende laag bedoeld hierboven kan van nature aanwezig zijn indien de geologische toestand van het terrein voldoende waarborgen biedt inzake ondoorlatendheid. Het bewijs van ondoorlatendheid wordt door de aanvrager voldoende bewezen en moet door de toezichthoudende overheid aanvaard worden. De natuurlijke omstandigheden dienen in ieder geval voldoende garanties te bieden om elke bodem- of grondwaterverontreiniging ingevolge het weglekken van percolaat te voorkomen;
Indien de geologische barrière niet op natuurlijke wijze aan bovengenoemde voorwaarden voldoet, kan zij kunstmatig worden aangevuld en versterkt met andere middelen die een gelijkwaardig beschermingsniveau garanderen. Een kunstmatige geologische barrière mag niet dunner zijn dan 0,5 meter.
```

### flemish-vlarem-ii-1995 p-f53d399332bc46ddc64a3cc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 5. Bij het storten in ophoging wordt het volledige stortterrein met stortdijken omgeven. De stortdijken zijn voldoende breed en hoog opgevat. Het dijklichaam wordt opgebouwd uit homogeen bodemmateriaal dat voldoende verdicht wordt. De stortdijken worden aangebracht overeenkomstig de vordering der stortactiviteiten zoals aangegeven in het goedgekeurde werkplan. Het buitenbeloop van de dijk wordt met gras ingezaaid. (ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-1f3aa5cf59605956421f68a5 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 2. Het storten van afvalstoffen mag slechts worden begonnen nadat de toezichthoudende overheid het terrein heeft geïnspecteerd en zich ervan heeft vergewist dat het voldoet aan de desbetreffende voorwaarden van de vergunning. De voormelde vaststellingen worden schriftelijk vastgelegd in het proces-verbaal houdende oplevering van de stortplaats en uitdrukkelijke toelating tot het beginnen van de stortactiviteiten. Een en ander doet op geen enkele wijze af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-4889078d61a81e4103043f63 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.3.4. (vanaf )
[§ 1. Overeenkomstig de resultaten van de hydrogeologische studie en de stabiliteitsstudie wordt voor categorie 3 stortplaatsen, voor de aanvang van de inrichting van de stortplaats een inrichtingsplan opgesteld door een een door de toezichthoudende overheid aanvaarde deskundige en ter goedkeuring voorgelegd aan de toezichthoudende overheid. Het inrichtingsplan van de stortplaats omvat:
- aanvullings-, nivellerings- en profileringsplan;
- voor stortplaatsen in ophoging: constructie van de stortdijken (afmetingen en gebruikte materialen);
- constructie en uitvoering van de afsluitlaag met beschermingslagen (gebruikte materialen).
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-1995 p-97120ba53f3d710efb9274d1 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.2.4.6.4. (vanaf )
Topografie van de stortplaats: ge­ge­vens over de gestorte massa
Jaarlijks worden volgende gegevens verzameld:
| Exploitatiefase | Nazorgfase
1.1 Structuur en samenstelling van de gestorte massa 1 | Jaarlijks
1.2 Inklinkingsgedrag van de gestorte massa | Jaarlijks | Jaarlijks
Nota's (1) Gegevens voor de status van de desbetreffende stortplaats: het met afval bedekte oppervlak, volume en samenstelling van het afval, stortmethode, tijdstip en duur van stortwerkzaamheden, berekening van de resterende stortcapaciteit op de stortplaats.
(ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)
```

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-337827fe9dae6d188f07784f (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.2.5.4.6. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004)]
```

### flemish-vlarem-ii-1995 p-01029e15d16140f16eb77eac (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst.
```

### flemish-vlarem-ii-1995 p-be04d3b20dba75e729fa86ff (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.1.1. (vanaf )
Onverminderd de algemene lozings­voor­waarden voor lozing van afvalwater in de open­bare riolering en kunstmatige afvoerwe­gen voor hemelwa­ter, bepaald in de hoofdstukken 4.2. en 7.2., zijn voor de lozin­gen van stedelijk afvalwater via een opvang­sys­teem dat niet is aangesloten op een afval­waterbe­hande­lingsin­stallatie, geen specifieke emis­siegrens­waarden van toe­passing.
```

### flemish-vlarem-ii-1995 p-45d850d575a5309bdf13ea51 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-fcd145bacb30f3341b9b5ba3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-690ddb1a389381c4c106eca6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Als het departement vaststelt of op basis van technische indicaties verwacht dat een algemene technische storing minimaal veertien dagen de digitale indiening of behandeling van aanvragen, verzoeken, meldingen of beroepen in het gedrang brengt of zal brengen, brengt het de Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, daarvan op de hoogte.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, worden gemachtigd om, na daarvan op de hoogte te zijn gebracht, tijdelijk de analoge indiening of indiening per digitale drager en analoge behandeling toe te laten of te verplichten. De voormelde ministers kunnen daarbij een onderscheid maken tussen de soorten aanvragen, verzoeken of ambtshalve initiatieven of meldingen, vermeld in artikel 14/1, tweede lid, van het decreet van 25 april 2014, de verschillende vergunningsplichten, vermeld in artikel 5 van het voormelde decreet, en het feit of het een aanvraag, een verzoek of een melding betreft. De voormelde ministers bepalen in één of meerdere beslissingen het begin en het einde van de langdurige technische storing.
Het bevoegd bestuur bepaalt in het geval van een tijdelijk toegelaten of verplichte analoge indiening of behandeling het aantal benodigde exemplaren van de aanvraag, het verzoek of de melding.
De beslissingstermijnen van de met toepassing van dit artikel met een analoge zending ingediende aanvragen, verzoeken of meldingen worden met veertien dagen verlengd.".
```

### flemish-permit-government-decree-2015 p-b2b305f72801aa9e877a501e (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :
1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);
2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.
3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;
4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°.
```

### flemish-permit-government-decree-2015 p-953d71056089535ed79a5b0e (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Als een vergunningsaanvraag of een beroep uitgaat van een instantie die conform artikel 35, 37, 38/1 of 38/3 advies moet uitbrengen, verleent die instantie geen advies.
```

