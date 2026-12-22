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
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 576fe450aff8b4605eb9690246520877c38f2d61"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 576fe450aff8b4605eb9690246520877c38f2d61"
 }
]
```

## lk-08082626-9fce-41bd-8e91-6856b2c0cf2d

- inputSha256: `2934364f15156321f58885692572f20207b7b7cc173961b4c81cbcd731493689`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (context), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (cited), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (context), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-08082626-9fce-41bd-8e91-6856b2c0cf2d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/1 (inserted 2016, amended 2021 and 2025): splitting a dwelling or changing the number of housing units in a building is subject to notification instead of a permit if one subordinate unit is created in an existing dwelling, forms one physical whole with the main unit, takes at most one third of the gross floor area, serves to house persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection, is temporary (up to six months after temporary protection ends, otherwise at most three years per property) and main and subordinate unit have the same (bare) owner; ending the split is also subject to notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"fysiek geheel met de hoofdwooneenheid;"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de opvang van Fedasil moeten verlaten;\nb) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;\n[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een periode tot maximaal zes maanden na de be"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een totale duur van maximaal drie jaar per goed]3;"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>"},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn,"},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"in een bestaande woning wordt"}],"actor":{"text":"The owner who splits a dwelling or changes its number of housing units (and the contractor carrying out the works for it).","evidenceIds":["e1","e7"]},"action":{"text":"Files a notification instead of applying for a permit for the split or change, and again when the split ends.","evidenceIds":["e1","e8"]},"conditions":[{"text":"One subordinate unit is created in an existing dwelling and forms one physical whole with the main unit.","evidenceIds":["e13","e2"]},{"text":"The subordinate unit, shared spaces excluded, takes at most one third of the gross floor area of the whole dwelling.","evidenceIds":["e3"]},{"text":"It houses persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection.","evidenceIds":["e4"]},{"text":"Housing is temporary: up to six months after temporary protection ends, or at most three years in total per property for the other groups.","evidenceIds":["e5","e6"]},{"text":"Main and subordinate unit have the same owner or bare owner.","evidenceIds":["e7"]}],"exceptions":[{"text":"Chapter 2 does not apply to acts contrary to planning regulations, spatial implementation plans, plans, subdivision permits or express permit conditions, on parcels with protected monuments (and in protected landscapes, townscapes and archaeological sites), in riparian zones and the 5 m strip along watercourses, or in front of the building line or in the setback zone.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Temporary-protection group and duration rules as amended with effect from 28 July 2025.","evidenceIds":["e9"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","Art. 6 (p-faca9d0c88ea1099bd6b3730, outside this batch) was read as context and is assumed to cover art. 5/1 because both stand in chapter 2; the riparian and watercourse exclusion is paraphrased because its quoted text contains replaced characters.","How and to whom the notification is filed now follows the environmental permit rules (art. 7 of this decree was repealed from 23 February 2017), which were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2f992102-61ba-4266-8bfb-bc40efab7a5d

- inputSha256: `a5861a7a78d1784fb455f726d42d2452cdfd195fd509bb833a7ac71c67c29eeb`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (cited), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f992102-61ba-4266-8bfb-bc40efab7a5d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/2 (inserted 2016, amended later): temporarily placing movable constructions usable for housing, and movable constructions for related functions, is subject to notification instead of a permit if placed by or for the government to house persons who must leave Fedasil reception, citizens whose home became uninhabitable, or persons under temporary protection; temporarily (up to six months after temporary protection ends, otherwise at most three years on military domain or community-facility areas and two years elsewhere); with a joint area of at most 1000 m² (military or community-facility areas) or 500 m² per property; not in erosion-sensitive or medium flood-risk areas; and at least ten metres from the parcel boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\n2) twee jaar per goed in alle andere gevallen"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\nd) 500 vierkante meter per goed in alle andere gevallen;"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) een gebied dat erosiegevoelig is;\nc) een gebied met middelgrote kans op overstromingen,"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"voor een periode tot maximaal zes maanden na de be"},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."}],"actor":{"text":"The government, or whoever places movable housing constructions on its behalf (for example a modular-building contractor).","evidenceIds":["e2"]},"action":{"text":"Files a notification instead of applying for a permit for the temporary placement of movable housing constructions and related constructions.","evidenceIds":["e1"]},"conditions":[{"text":"Placement by or for the government to house the listed groups (persons who must leave Fedasil reception, citizens whose home became uninhabitable, persons under temporary protection).","evidenceIds":["e2","e8"]},{"text":"Temporary: up to six months after temporary protection ends; otherwise at most three years per property on military domain or community-facility areas and two years elsewhere.","evidenceIds":["e7","e3"]},{"text":"Joint area at most 1000 m² per property on military domain or community-facility areas, 500 m² elsewhere.","evidenceIds":["e4"]},{"text":"Not in an erosion-sensitive area or an area with medium flood risk; at least ten metres from the parcel boundaries.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Chapter 2 does not apply to acts contrary to planning rules or express permit conditions (art. 6, read as context).","evidenceIds":["e9"]}],"quantities":[{"text":"1000 m² or 500 m² per property; 10 m from the boundaries; two or three years.","evidenceIds":["e3","e4","e6"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","The amendment notes after the article were not all quoted; the exact current wording of point 4, a) is \"...\" (removed). Art. 6 was read as context.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3815d626-9f17-492c-8b30-f806dd52f618

- inputSha256: `bfdf844ff69b642260e998f5f52ca0a060e82b8d9393feee3e3fe21472afc10d`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3815d626-9f17-492c-8b30-f806dd52f618","kind":"definition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 3 (in force 26 July 2026): the decree applies to new distribution installations and to extensions and complete relocations over more than 100 m designed after its entry into force; repairs, smaller adaptations and like-for-like replacements may follow either this decree or the rules in force when the installation was built; but under art. 3, third paragraph, arts. 7-10, 17, 37-63 (including the chapter on works by third parties near installations) and 67-75 (except art. 75, 1° to 3°) also apply to existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"Art. 3. Dit besluit is van toepassing op de volgende installaties:"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"nieuwe distributie-installaties;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties."},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"The natural-gas distribution network operator and anyone working on or near its distribution installations.","evidenceIds":["e1","e5"]},"action":{"text":"Applies the decree to new installations and to extensions and complete relocations over more than 100 m, and applies the listed articles, including the third-party works chapter, to existing installations as well.","evidenceIds":["e1","e2","e3","e5"]},"exceptions":[{"text":"Repairs, adaptations that are not extensions or complete relocations over more than 100 m, and replacements comparable to repairs may follow either this decree or the rules in force when the installation was built.","evidenceIds":["e4"]}],"timing":[{"text":"Entry into force 26 July 2026 according to the Justel header.","evidenceIds":["e6"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Art. 78 (transitional rule for installations designed before entry into force but built afterwards) and art. 77 (repeal of the royal decree of 28 June 1971) were read as context. The decree governs the public distribution network, not the indoor installation after the meter.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4026f46c-f4e8-401d-91f0-3dea31141c48

- inputSha256: `9f13199b9119be32f56441739f7305e3df315f7cd1f85f3bca2361cf6bafe0d9`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b839ee11f8d7ce8f6ec8982e (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27356bf8751a4a7bc4d59b7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-e2684fd2b48b8e51161e92a3 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4026f46c-f4e8-401d-91f0-3dea31141c48","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 40: without the distribution network operator's prior written agreement, the cover above a pipe may not be changed so that the required burial depth is no longer respected, the pipe may not come to lie in a foundation layer or masonry, no hard material may be within 10 cm of a distribution installation, and no other underground installations may be placed lengthwise in the vertical plane above distribution installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"Art. 40. Zonder voorafgaandelijk schriftelijk akkoord van de distributienetbeheerder:"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag de hoogte van de dekking boven de leiding niet gewijzigd worden zodat de vereiste ingravingsdiepte wordt gerespecteerd;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag de leiding niet in een funderingslaag of metselwerk komen te liggen;"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag zich geen enkel hard materiaal bevinden op minder dan 10 centimeter van een distributie-installatie;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mogen geen andere ondergrondse installaties in de lengterichting in het verticale vlak boven distributie-installaties worden geplaatst."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"}],"actor":{"text":"Anyone doing works above or near a distribution pipe (no actor is named), such as road, paving and utility contractors.","evidenceIds":["e1"]},"action":{"text":"Obtains the operator's prior written agreement before changing the cover above a pipe, embedding it in a foundation layer or masonry, placing hard material within 10 cm, or laying another underground installation lengthwise directly above it.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e6"]}],"quantities":[{"text":"No hard material within 10 cm of a distribution installation.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Point 1 reads literally that the cover may not be changed \"so that\" the required depth is respected; read here as meaning the cover may not be changed in a way that breaks the required burial depth, which should be checked against the Gazette text.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5dc39719-ed92-4826-8c79-07ef5a2af5be

- inputSha256: `5f42ff4a7b8abfdd2dd140d8136757a14824ba043ad57fee6faad5595631682d`
- dependencyDigests: `{}`
- passages: flemish-gipod-klip-amendment-decree-2026-01-30/p-8d5658dbca37d468bb57da7a (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-b81d32dcfc1e1ced4e7cf3f8 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-b14677bf6c033592689fcdd9 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-5e1295051e5331fdf89b09b5 (context), flemish-klip-decree-2008/p-360d849d67e2c853a928d4f2 (context), flemish-klip-decree-2008/p-a6bff9ea39f2525e70793d32 (cited), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), klip-fee-decree-2017/p-6f93ff5e6ddb81cc62229803 (context), klip-fee-decree-2017/p-ebd31c70529b645641435535 (cited), klip-fee-decree-2017/p-ce4a3105d9fc7ac8b04ed4a3 (cited), klip-fee-decree-2017/p-bc299b641db6edae23fe7011 (context), klip-fee-decree-2017/p-cdd2f38406cc4d384dc499ba (context), klip-fee-decree-2017/p-7ba42d4895f00703105b50d7 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-971a6d55b1076d174c45ac60 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-fc37b7b2fbb6a624608a8adb (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-ecfe14413a6262a88d89394c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5dc39719-ed92-4826-8c79-07ef5a2af5be","kind":"financial","title":"Flemish government decree of 30 January 2026, art. 2, inserting art. 3/1 into the KLIP fee decree of 8 September 2017: the KLIP plan-request fees of KLIP decree art. 5, § 1 and arts. 1-3 of the fee decree are indexed annually from 1 February 2026 as fee x new index / base index (consumer price index of November 2017 as base, the index of the second month before the indexed fee takes effect as new index), rounded up to the next ten cents, and no indexed amounts are collected for the period before 1 February 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule:"},{"id":"e2","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;"},{"id":"e3","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de ge"},{"id":"e4","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge"},{"id":"e5","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag na de indexering wordt afgerond naar de hogere tien cent."},{"id":"e6","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge"},{"id":"e7","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b14677bf6c033592689fcdd9","quote":"Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026."},{"id":"e8","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap."},{"id":"e9","sourceId":"klip-fee-decree-2017","passageId":"p-ebd31c70529b645641435535","versionId":"1323828","versionStart":"2018-01-01","quote":"De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m²."},{"id":"e10","sourceId":"klip-fee-decree-2017","passageId":"p-ce4a3105d9fc7ac8b04ed4a3","versionId":"1323829","versionStart":"2018-01-01","quote":"Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is."},{"id":"e11","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer"},{"id":"e12","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd."},{"id":"e13","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-fc37b7b2fbb6a624608a8adb","quote":"Inwerkingtreding : 15 februari 2026"}],"actor":{"text":"The plan requester who files a KLIP plan request (such as a contractor), owing the fee to the agency.","evidenceIds":["e8","e10"]},"action":{"text":"Pay plan-request fees at the annually indexed amount.","evidenceIds":["e1","e11","e4","e12"]},"conditions":[{"text":"Base index November 2017; new index of the second month before the month the indexed fee applies.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Indexed annually from 1 February 2026; art. 2 in force 1 February 2026; no indexed amounts for earlier periods.","evidenceIds":["e4","e6","e7","e13"]}],"quantities":[{"text":"Rounded up to the next ten cents.","evidenceIds":["e5"]},{"text":"Amounts indexed (not themselves part of the amending decree): EUR 10 per plan request under KLIP decree art. 5, § 1 (version from 1 January 2024), EUR 5 where the plan-request zone is at most 200 m² (fee decree art. 1) and an extra EUR 5 for plan data in vector format requested by a professional plan requester (fee decree art. 2), all before indexation.","evidenceIds":["e8","e9","e10"]}],"limitations":["Archived Justel text of the Flemish government decree of 30 January 2026 (SHA-256 5552fed5…), published 5 February 2026; several quotes from it are cut before garbled characters ('geïndexeerd'). The archived Codex consolidation of the 2017 fee decree (klip-fee-decree-2017) holds the same art. 3/1 from 1 February 2026 without the garbling and the amounts of arts. 1 to 3; the Codex KLIP decree holds art. 5, § 1. No indexed amount is computed here, because no consumer price index is archived.","The decree was published on 5 February 2026 and the Justel header gives 15 February 2026 as its general entry into force, while its art. 3 puts art. 2 into force on 1 February 2026; the text of art. 3 is followed here. Whether a fee for a request made between 1 and 14 February 2026 could be indexed is not settled by the saved texts.","Flie could show a KLIP request cost estimate only as the company's own value, not as the official fee.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-72979cee-72b3-41bc-a522-72c4120461fc

- inputSha256: `a156e1e781e6425f9e5245f8a756d85e8052586da748a7514b024a088a7e5ebf`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-bfe240e6eb0e8dd0c042764d (context), flemish-notification-acts-decree-2010-07-16/p-375aaa265ac8cf3039dde335 (cited), flemish-notification-acts-decree-2010-07-16/p-4a8fa66210f696033504f717 (context), flemish-notification-acts-decree-2010-07-16/p-7cc1706f1d623f44e2ba8e86 (context), flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (cited), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-1bbedd8eb09e0228c8e33e59 (context), flemish-notification-acts-decree-2010-07-16/p-d4f28de97ae6a3419dd27906 (cited), flemish-notification-acts-decree-2010-07-16/p-824a84d2c3c8beff0b979212 (cited), flemish-notification-acts-decree-2010-07-16/p-929df028d0619d80fa5ac73a (cited), flemish-notification-acts-decree-2010-07-16/p-41ea66e65c81b14daca68b97 (context), flemish-notification-acts-decree-2010-07-16/p-ffff528a9d91c1b7b359f400 (context), flemish-notification-acts-decree-2010-07-16/p-6810c1a8880974de5042dda3 (cited), flemish-notification-acts-decree-2010-07-16/p-093ff02d7b4c36234c9a8ab6 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5043469aa1680d523713ee2a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-9577bc8fee6fbbd1487ca55a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-2a0260a992b8ec440126864a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-631bd534d3e15baaeb92ee88 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-9385cba007452095d9522776 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0642fcdaf89b6abda839df3c (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-e07906a3f54ffa68effa23da (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-73566ae9256c5c4618935a55 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-ab72ed32d0f32333ec24c9df (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-2cace99cd11983f6afba920a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-4855c3f73881fb555dd4389d (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e692e8f95ca8cde8928c88f7 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-5bdd3ceba6c2aa7471c5fa5c (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-96fa612104af220317177dd4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72979cee-72b3-41bc-a522-72c4120461fc","kind":"amendment","title":"Flemish Government decree of 6 February 2026 amending the notification decree of 16 July 2010, in force 1 March 2026: arts. 2 to 5 and art. 1, 1°, 2° and 4° to 9° of the notification decree are repealed, and acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification; per the report to the government, notification is reserved for temporary acts, the interior works and works on facades and roofs with stability works of old arts. 2 and 3 became permit-free (now arts. 2.1 and 3.1, 2° and 4°, of the permit-free acts decree, with an architect required for stability works in the version from 5 September 2026), the attached annexes up to 40 m² of old art. 4 are no longer notifiable and stay subject to a permit, and the seaport acts of old art. 5 are only exempt, under arts. 4.1 to 4.4 of the permit-free acts decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-375aaa265ac8cf3039dde335","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c9de493660b476f1e0f28881","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Algemeen principe binnenverbouwingen :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Algemeen principe verbouwingen van zijgevels en achtergevels en daken :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft."},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht."},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-6810c1a8880974de5042dda3","quote":"(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-5f68d6e509e12ec7bbdb15f5","versionId":"1539360","versionStart":"2026-03-01","quote":"worden punt 1° en 2° en punt 4° tot en met 9° opgeheven."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e12","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e13","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e14","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"wordt de melding voorbehouden voor tijdelijke handelingen."},{"id":"e15","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit."},{"id":"e16","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren."},{"id":"e17","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden."},{"id":"e18","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling."},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0642fcdaf89b6abda839df3c","versionId":"1549449","versionStart":"2026-09-05","quote":"4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0642fcdaf89b6abda839df3c","versionId":"1549449","versionStart":"2026-09-05","quote":"2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;"},{"id":"e24","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-4855c3f73881fb555dd4389d","versionId":"1539356","quote":"De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld."},{"id":"e25","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e26","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-d54638ea71939790ebb0e894","versionId":"1549451","versionStart":"2026-09-05","quote":"Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd."},{"id":"e27","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e28","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"},{"id":"e29","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Clients (bouwheren) and contractors deciding whether renovation, annex or seaport works need a permit, a notification or nothing in Flanders.","evidenceIds":["e3","e4","e6","e11"]},"action":{"text":"Cannot notify the acts of old arts. 2 to 5 for notifications made from 1 March 2026; must instead check whether the works fall under an exemption of the permit-free acts decree or need a permit. A notification made before 1 March 2026 is handled under the procedural rules valid on its date.","evidenceIds":["e1","e2","e10","e11","e12","e13"]},"conditions":[{"text":"Repealed from 1 March 2026: arts. 2 to 4, art. 5 (as replaced in 2016) and points 1°, 2° and 4° to 9° of art. 1 of the notification decree of 16 July 2010.","evidenceIds":["e1","e2","e10","e11"]},{"text":"What the repealed categories covered (2010 report): interior works with stability works as subject to notification (without them, exempt); side and rear facade and roof works with stability works as subject to notification if the building volume is unchanged; attached annexes of subordinate character, all together at most 40 m², as subject to notification. Stability works were then kept out of the exemption because they need an architect.","evidenceIds":["e3","e4","e5","e6","e7","e9"]},{"text":"Old arts. 2 and 3 (interior works and works on side and rear facades and roofs with stability works): per the reports to the government these works are moved to the permit-free acts decree, with the added condition that the energy performance of the building must not get worse. The Codex Vlaanderen text of art. 2.1 (dwellings; art. 3.1 reads the same for other buildings) in the version from 5 September 2026 exempts works on facades and roofs without worse energy performance or volume change, and interior renovations, but where stability works are involved only if an architect is appointed for design and supervision. That condition is not in the wording that applied from 1 March 2026: arts. 2 and 4 of the permit-free acts amendment decree of 6 February 2026 replaced point 4° of arts. 2.1 and 3.1 by 'binnenverbouwingen' alone, and arts. 14 and 15 of the decree of 10 July 2026 added the architect sentence to points 2° and 4°, in the version dated from 5 September 2026, without earlier effect (art. 19 names other articles only). From 1 March to 4 September 2026 the exemption of those points therefore carried no architect condition.","evidenceIds":["e15","e16","e19","e20","e24","e25","e26","e27","e28","e29"]},{"text":"Old art. 4 (attached annexes up to 40 m²): per the report, these constructions stay subject to a permit to protect citizens and give legal certainty.","evidenceIds":["e17"]},{"text":"Old art. 5 (seaport areas): per the report, only one regime remains, an exemption; the Codex Vlaanderen text of arts. 4.1 to 4.3 of the permit-free acts decree (version from 1 March 2026) now carries seaport limits of 300 m² per project zone for constructions and 500 m² per project zone for paving and for buildings.","evidenceIds":["e18","e21","e22","e23"]},{"text":"Per the report, notification is reserved for temporary acts (besides the notification for care housing provided by decree).","evidenceIds":["e14"]}],"timing":[{"text":"In force 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of notification. The archived Justel text of the notification decree is updated to 26 February 2026 and already marks the repeal.","evidenceIds":["e1","e2","e8","e12","e13"]}],"quantities":[{"text":"Old art. 4: attached annexes at most 40 m² in total. Seaport exemptions now: 300 m² (constructions), 500 m² (paving), 500 m² (buildings) per project zone.","evidenceIds":["e7","e21","e22","e23"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","The amending decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, Codex Vlaanderen, with its report to the government and Council of State advice 78.591/1) was read in full; its art. 4 also brings arts. 71 and 79 of the decree of 17 May 2024 into force. The report's statements on where the acts went are explanation, not operative text; the operative exemptions are in the permit-free acts decree (flemish-permit-free-acts-decree-2010-07-16-codex) and its amending decree of 6 February 2026. The decree of 10 July 2026 that added the architect condition is now archived (flemish-permit-free-acts-architect-amendment-decree-2026-07-10, Codex Vlaanderen, numac 2026006258, Gazette 26 August 2026); arts. 14 and 15 add the sentence to points 2° and 4° of arts. 2.1 and 3.1, and Codex dates them from 5 September 2026. The decree's other articles concern vacant business premises and the Flemish Tax Code. No report to the government or Council of State advice (79.481/1) on it is saved. Other rules on the mandatory use of an architect were not checked beyond art. 4 of the Act of 20 February 1939 (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3).","The 2010 report (Verslag aan de Vlaamse Regering) explains the original 2010 text and is not itself an operative rule; its VCRO article references (4.2.2 etc.) are to the 2010 Codex. Old art. 5 (seaport areas) is summarised only through the 2026 report and the successor exemptions.","Settles the former open point of this proposition: the forms of the Omgevingsvergunningsbesluit that still quote arts. 2 to 5 of the notification decree (lk-fda7d3ee-533a-48b4-973b-f492ba8f0040, lk-6df7f579-18ba-47c7-9bf9-fb9a8175938c, lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7) print outdated extracts; the repeal by a legal instrument in force is followed. The arts. 4.1 to 4.4 exemptions are not identical to the old seaport notification conditions (for example the forms' fire-load class A statement does not appear in art. 4.3).","For Flie: whether specific works need a permit, a notification or nothing is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a61e4260-4afb-43fd-b8e6-35510bd54f18

- inputSha256: `39022003f8e8a4cc312faa383dda766d3015aaed3ab6a0cc4810fe958ba31e50`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-e52c68a7b91f97f64d01565f (context), flemish-housing-code-government-decree-2021/p-ec0cc7802fffc98fb83c272f (cited), flemish-housing-code-government-decree-2021/p-94b484428ac50f0feb0b0c50 (cited), flemish-housing-code-government-decree-2021/p-e6fadf0725efdad1b7aecd89 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a61e4260-4afb-43fd-b8e6-35510bd54f18","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021, arts. 5.84 and 5.87 (subsidy for caravan sites, woonwagenterreinen, version from 1 January 2021): the subsidy depends on compliance with the minister's norms for minimum individual and collective utilities, road, sewer and environment works, service buildings, pitches and management, and for utilities, service buildings and road, sewer and environment works is at most €55,000 per pitch, linked to the ABEX index and adjusted each January from the ABEX index of 1 January 2016","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-ec0cc7802fffc98fb83c272f","versionId":"1412670","versionStart":"2021-01-01","quote":"De toekenning van de subsidie is afhankelijk van de naleving van de normen die de minister vaststelt voor een minimale uitrusting met individuele en collectieve nutsvoorzieningen, voor de wegen-, riolerings- en omgevingswerken, voor de individuele en collectieve dienstgebouwen, voor de standplaatsen en voor het beheer."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-94b484428ac50f0feb0b0c50","versionId":"1412673","versionStart":"2021-01-01","quote":"De subsidie voor de individuele of collectieve nutsvoorzieningen, de individuele of collectieve dienstgebouwen en de wegen-, riolerings- en omgevingswerken bedraagt ten hoogste 55.000 euro per standplaats. Dat bedrag wordt gekoppeld aan de ABEX-index en jaarlijks aangepast in de maand januari met als basis de ABEX-index van 1 januari 2016."}],"actor":{"text":"The initiator of a caravan site receiving the Flemish subsidy (typically a public body); contractors carry out the subsidised utilities, buildings and road, sewer and environment works.","evidenceIds":["e1","e2"]},"action":{"text":"The subsidy is granted only if the ministerial norms are met and is capped per pitch.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Compliance with the minister's norms for utilities, road, sewer and environment works, service buildings, pitches and management.","evidenceIds":["e1"]}],"timing":[{"text":"The cap is adjusted each January to the ABEX index, base 1 January 2016.","evidenceIds":["e2"]}],"quantities":[{"text":"At most €55,000 per pitch (ABEX-indexed).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); arts. 5.84 and 5.87 are shown in versions from 1 January 2021 with no end date. Whether they apply unchanged on 9 December 2026 was not verified; the indexed amount for 2026 is not in the text.","The ministerial norms are not in the saved sources and were not read. Who may be an initiator (art. 5.81, 1°, which refers to art. 5.55 of the Flemish Housing Code 2021) and the application procedure were not checked; the subsidy concerns the site's initiator, not the contractor directly.","Context read but not quoted: in the versions from 10 October 2026, art. 5.82 grants the subsidy to initiators that renovate caravan sites, art. 5.85 sets it at most at 90% of the renovation cost, art. 5.86, § 2 lists the eligible costs of a renovation and applies the maximum of art. 5.87, and art. 5.83, § 3, 6° requires pro rata repayment if the art. 5.84 norms are not met. Since that date the per-pitch cap is therefore read within a renovation subsidy; earlier versions of those articles are not in the copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e88587a9-72c0-482c-874b-44b3f34ced26

- inputSha256: `84336cd555cc67761139a6a680592000f09636d74b1a4238a9a6680b589e6b69`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-2f10d5be94d5da96c7657f3f (context), flemish-housing-code-government-decree-2021/p-429e2602aec6ba7f0bd51c67 (cited), flemish-housing-code-government-decree-2021/p-b6ccfdc752996e6e4dccc946 (context), flemish-housing-code-government-decree-2021/p-1c8d2cb15caeacab7a30df5c (context), flemish-housing-code-government-decree-2021/p-9d2ae7fe732847dfac63479e (cited), flemish-housing-code-government-decree-2021/p-ed7347ae72dc041804c1e6bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e88587a9-72c0-482c-874b-44b3f34ced26","kind":"threshold","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.49, fourth and fifth paragraphs (VMSW energy-renovation premium for social housing companies, version from 10 October 2026): for a rebuilding, or for a renovation of more than 25% of the outer shell where the dwelling units concerned total more than 2,000 m² usable floor area, a demolition follow-up plan (sloopopvolgingsplan) is submitted (for single-family dwellings a VMSW template instead); for a rebuilding, or for a renovation where the dwelling units total more than 2,000 m², it is shown after completion that at least 70% by weight of the non-hazardous construction and demolition waste arising on site is prepared for reuse or recycled, by a demolition attestation (sloopattest) or equivalent proof such as weighbridge tickets; naturally occurring EWC 17 05 04 material is left out and backfilling does not count; whether the 2,000 m² limit also applies to a rebuilding is not clear from the wording","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;"}],"actor":{"text":"A social housing company (woonmaatschappij) applying for the VMSW premium of art. 5.51.","evidenceIds":["e1"]},"action":{"text":"Submit a demolition follow-up plan where required and, after completion, show the 70% reuse or recycling rate of non-hazardous construction and demolition waste with a demolition attestation or equivalent proof such as weighbridge tickets.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Demolition follow-up plan: a rebuilding, or a renovation of more than 25% of the outer shell where the total usable floor area of the dwelling units concerned exceeds 2,000 m² (whether the area limit also applies to a rebuilding is not clear from the wording).","evidenceIds":["e2"]},{"text":"70% reuse or recycling: a rebuilding, or a renovation where the total usable floor area exceeds 2,000 m² (same open question for a rebuilding); measured in kilograms of non-hazardous construction and demolition waste arising on the construction site.","evidenceIds":["e3"]},{"text":"At application the company declares, where applicable, that a demolition follow-up plan has been drawn up (art. 5.54, first paragraph, 5°).","evidenceIds":["e7"]}],"exceptions":[{"text":"For single-family dwellings the company submits the VMSW template based on Regulation (EU) 2020/852 instead of a demolition follow-up plan.","evidenceIds":["e6"]},{"text":"Naturally occurring material of category 17 05 04 of the European waste list is left out of the calculation, and backfilling does not count as preparation for reuse or recycling.","evidenceIds":["e4"]}],"timing":[{"text":"The 70% rate is shown after completion of the works.","evidenceIds":["e3"]}],"quantities":[{"text":"More than 25% of the outer shell; more than 2,000 m² total usable floor area; at least 70% by weight.","evidenceIds":["e2","e3"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.49 is quoted in its version from 10 October 2026 (version ID 1550864). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","The demolition follow-up plan and demolition attestation are those of arts. 4.3.3 and 4.3.5 of the VLAREMA decree of 17 February 2021, which was not read for this proposition; whether VLAREMA itself independently requires them for the same works was not checked here.","Relevance for Flie: on such a project the contractor's weighbridge tickets and waste-removal records may be the evidence the housing company needs. Flie could keep them as the company's own records per site; it must not compute or certify the 70% rate or present it as proof of eligibility.","Scope not settled by the text (second-opinion note of 10 December 2026): in 1° and 3° the floor-area limit stands in the clause that follows 'bij een renovatie waarbij', so read literally a rebuilding is covered whatever its floor area; the fifth paragraph's template for single-family dwellings fits that reading, but applying the 2,000 m² limit to both is also possible. Flie must not state which projects are concerned.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ee178905-8769-4ce3-8812-a3e4156cf2e5

- inputSha256: `8ef035ea585d8bf87ad9790ad2e1330ae55fd2957308df3c51746879e5851fee`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b591c00fb6064d6904de20ae (context), flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (cited), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-97c99f2d51ddf382ce7f4ba4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-18dc736d0ae7d5a619e93129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b541768d2287376dc4b720b1 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-0f2de4a9febfdadfb096ade4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee178905-8769-4ce3-8812-a3e4156cf2e5","kind":"exception","title":"Permit-free acts decree art. 7.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for temporary acts needed to carry out permitted, acknowledged-notified, permit-free or non-permit-bound acts if they take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement, and they must be undone within thirty days after the end of the works; nor for temporarily placing movable constructions during permitted, notified, exempt or non-permit-bound renovation or rebuilding of buildings to house functions that cannot continue in the building, for at most two years (permitted or notified works) or one year (exempt or non-permit-bound works), at most 3.5 m high, at least 2 m from side and rear boundaries on private land, and removed within thirty days after the renovated building is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 ."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;\n2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;\n3� de maximale hoogte is beperkt tot 3,5 meter;\n4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;\n5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>\n(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-18dc736d0ae7d5a619e93129","versionId":"1539380","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren"},{"id":"e6","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-f3dd292e2fedd6f569638292","versionId":"1539341","versionStart":"2026-03-01","quote":"1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;"}],"actor":{"text":"Contractor and building owner carrying out permitted, acknowledged-notified or permit-free works.","evidenceIds":["e1"]},"action":{"text":"May carry out temporary site acts (site set-up) and place temporary movable constructions for displaced functions without a separate urban-development permit, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Temporary acts must be needed to carry out the permitted, acknowledged-notified, permit-free or non-permit-bound acts and take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement. The words \"or non-permit-bound\" in the first paragraph were inserted from 1 March 2026 by art. 15, 1° of the decree of 6 February 2026 and stand in the Codex Vlaanderen text; the Justel consolidation omits them.","evidenceIds":["e1","e5","e6"]},{"text":"Movable constructions house functions that cannot continue in the building during the works; at most 3.5 m high; on private land at least 2 m from side and rear boundaries.","evidenceIds":["e3"]}],"timing":[{"text":"Temporary acts are undone within thirty days after the end of the works.","evidenceIds":["e1"]},{"text":"Movable constructions: at most two years for permitted or notified renovation or rebuilding, at most one year for exempt or non-permit-bound renovation, removed within thirty days after the building is taken into use.","evidenceIds":["e3"]},{"text":"The works-and-site-strip wording and the 30-day rule date from an amendment in force on 24 August 2024; the references to non-permit-bound acts (first paragraph) and renovations (second paragraph) from 1 March 2026.","evidenceIds":["e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, art. 7.1 in its version from 1 March 2026, p-18dc736d0ae7d5a619e93129) and art. 15 of the amending decree of 6 February 2026 (p-f3dd292e2fedd6f569638292): the Justel consolidation applied art. 15, 2° and 3° but not 1°; the text of the instrument is followed.","Art. 7.1 (p-ed5e1ae7866cf652e1b9ccb1) is outside this batch's assigned passages and is cited as context because it governs construction-site set-up next to art. 7.2. Use of public domain (road occupation, GIPOD, municipal permits for containers and scaffolding) is governed by other rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: a site may record the end-of-works date and a company-set reminder to clear temporary site facilities within thirty days; this is the company's own planning aid, not a compliance statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f2644987-b68c-4ce4-8c21-9baede56723d

- inputSha256: `111d22637e4c3d10a226547c213284e1cd3061820c949efeaf1cabc9f8651a10`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-02e7896b6eaeed592ba5f2ea (context), flemish-permit-free-acts-decree-2010-07-16/p-6fa19445bfbc2db0c1c94161 (cited), flemish-permit-free-acts-decree-2010-07-16/p-e419a703d7502fac7bf3f467 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2644987-b68c-4ce4-8c21-9baede56723d","kind":"exception","title":"Permit-free acts decree art. 12.4 (Justel text updated to 26 November 2026): no urban-development permit is needed for placing communication cables, pipes and related appurtenances such as junction boxes on the outside of existing buildings in the colour of the façade or a neutral, unobtrusive colour if the installation does not rise above the building or construction, for underground technical installations and underground pipes and communication cables to telecommunication transmitting and receiving installations, and for the roll-out of fibre-optic networks, except the erection of buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.]1"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Telecom and fibre contractors and network operators.","evidenceIds":["e1","e3"]},"action":{"text":"May place the listed cables, pipes and underground installations and roll out fibre networks without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Cables and junction boxes on the outside of existing buildings: in the façade colour or a neutral, unobtrusive colour, not rising above the building or construction.","evidenceIds":["e1"]}],"exceptions":[{"text":"The fibre-network exemption does not cover erecting buildings.","evidenceIds":["e3"]}],"timing":[{"text":"The fibre-network exemption dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Telecom transmitting installations themselves are covered by art. 12.1 (companion proposition). Road-manager permission, GIPOD coordination and the KLIP cable-and-pipe information duty for excavation are separate rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-notification-acts-decree-2010-07-16 p-c9de493660b476f1e0f28881 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 5.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-87d252e98a0a0254de120405 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 5/1.[1 � 1. Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1� in een bestaande woning wordt ��n ondergeschikte wooneenheid gecre�erd;
2� de ondergeschikte wooneenheid vormt ��n fysiek geheel met de hoofdwooneenheid;
3� de ondergeschikte wooneenheid, daaronder niet begrepen de met de hoofdwooneenheid gedeelde ruimten, maakt maximaal ��n derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;
4� de creatie van de ondergeschikte wooneenheid gebeurt met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, � 1, vierde lid, en artikel 8, � 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorie�n van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
5� [3 de huisvesting is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 4�, c), voor een periode tot maximaal zes maanden na de be�indiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 4�, a) en b), voor een totale duur van maximaal drie jaar per goed]3;
6� de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen.
� 2. Het be�indigen van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 34, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2021-07-16/07, art. 1, 011; Inwerkingtreding : 16-08-2021>
(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-48df904ca5306819c68352e9 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 5/2.[1 Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:
1� de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, � 1, vierde lid, en artikel 8, � 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorie�n van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
2� [3 de plaatsing is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 1�, c), voor een periode tot maximaal zes maanden na de be�indiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 1�, a) en b), voor een totale duur van maximaal:
1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
2) twee jaar per goed in alle andere gevallen dan de gevallen, vermeld in punt 1);]3
3� de verplaatsbare constructies hebben een gezamenlijke maximale oppervlakte van:
c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
d) 500 vierkante meter per goed in alle andere gevallen;
4� de plaatsing gebeurt niet in [2 een van de volgende gebieden:
a) [3 ...]3;
b) een gebied dat erosiegevoelig is;
c) een gebied met middelgrote kans op overstromingen, zoals vastgesteld in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, geco�rdineerd op 15 juni 2018]2;
5� de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 35, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-notification-acts-decree-2010-07-16 p-4e2a308ddba84d3b1e4f77d3 (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
(2)<BVR 2022-11-25/07, art. 23, 012; Inwerkingtreding : 01-01-2023>
(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-faca9d0c88ea1099bd6b3730 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 6.[4 De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is.]4
De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., � 2, 46�, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, geco�rdineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook.
----------
(1)<BVR 2013-07-12/34, art. 2, 003; Inwerkingtreding : 01-09-2013>
(2)<BVR 2014-05-16/42, art. 13.1.52, 005; Inwerkingtreding : 01-01-2015>
(3)<BVR 2015-02-27/14, art. 8, 006; Inwerkingtreding : 01-05-2015>
(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>
(5)<BVR 2019-04-26/48, art. 94, 010; Inwerkingtreding : 01-01-2019>
HOOFDSTUK 3. - Indienings- en betekeningswijze van de melding
```

### flemish-notification-acts-decree-2010-07-16 p-3418c190f7df04916ac1757f (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 7.
<Opgeheven bij BVR 2015-11-27/29, art. 662, 009; Inwerkingtreding : 23-02-2017>
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16� incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17� KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, � 1, 1�, van het KLIP-decreet van 14 maart 2008;
18� kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19� lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20� leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21� maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22� middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23� middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24� nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25� normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26� noodplan: het noodplan, vermeld in artikel 70;
27� station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28� toezichthouders: de personen, vermeld in artikel 16.1.3, � 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29� werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1� nieuwe distributie-installaties;
2� uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1� tot en met 3�. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27e7678ad765cd40414439f (context by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 4. Dit besluit is van toepassing op de volgende personen:
1� de distributienetbeheerder;
2� elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;
3� elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties.
HOOFDSTUK 2. - Technische kenmerken van het aardgasdistributienet
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b839ee11f8d7ce8f6ec8982e (context by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 39. Als de derde, ondanks de voorgeschreven maatregelen, oordeelt dat er een verhoogd risico blijft bestaan voor het aardgasdistributienet door de geplande werken, informeert die de distributienetbeheerder daarover zo snel mogelijk.
De distributienetbeheerder deelt de derde zo snel mogelijk schriftelijk of tijdens een overleg mee of er bijkomende maatregelen nodig zijn. Die maatregelen kunnen betrekking hebben op:
1� de organisatie van het toezicht op de werf in overleg met de veiligheidsco�rdinator tijdens de uitvoering van de werken;
2� het verplaatsen of vervangen van de distributie-installaties;
3� het plaatsen van bijkomende beschermingen;
4� het uitstellen van de werken.
De derde neemt de maatregelen die de distributienetbeheerder heeft opgelegd.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27356bf8751a4a7bc4d59b7 (cited by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 40. Zonder voorafgaandelijk schriftelijk akkoord van de distributienetbeheerder:
1� mag de hoogte van de dekking boven de leiding niet gewijzigd worden zodat de vereiste ingravingsdiepte wordt gerespecteerd;
2� mag de leiding niet in een funderingslaag of metselwerk komen te liggen;
3� mag zich geen enkel hard materiaal bevinden op minder dan 10 centimeter van een distributie-installatie;
4� mogen geen andere ondergrondse installaties in de lengterichting in het verticale vlak boven distributie-installaties worden geplaatst.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-e2684fd2b48b8e51161e92a3 (context by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 41. Er worden geen bouwwerken boven een distributie-installatie geplaatst.
De werken in de nabijheid van een distributie-installatie mogen de distributienetbeheerder niet verhinderen onderhoud uit te voeren op het aardgasdistributienet of toegang te hebben tot distributie-installaties bij latere uitvoering van werken aan leidingen.
Afdeling 2. - Maatregelen bij het opstarten van en tijdens de werken
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-8d5658dbca37d468bb57da7a (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Artikel 1. In artikel 1, 1�, van het besluit van de Vlaamse Regering van 9 december 2016 houdende de uitvoering van het decreet van 4 april 2014 houdende de uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest en van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, ingevoegd bij het besluit van de Vlaamse Regering van 9 september 2022, wordt de zinsnede "artikel 3, 1�, van het GIPOD-decreet van 4 april 2014" vervangen door de zinsnede "artikel 1, 2�, van het besluit van de Vlaamse Regering van 18 maart 2016 houdende de oprichting van het intern verzelfstandigd agentschap Digitaal Vlaanderen en de vaststelling van de werking, het beheer en de boekhouding van het Eigen Vermogen Digitaal Vlaanderen".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b81d32dcfc1e1ced4e7cf3f8 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 2. In het besluit van de Vlaamse Regering van 8 september 2017 tot diversificatie van het bedrag van de retributie voor een planaanvraag en het bepalen van een bijkomende retributie voor een andere functionaliteit van het KLIP als vermeld in artikel 5 van het KLIP-decreet van 14 maart 2008 wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De bedragen, vermeld in artikel 5, � 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: ge�ndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1� basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2� nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de ge�ndexeerde retributie ingaat;
3� retributie: de respectieve bedragen, vermeld in artikel 5, � 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge�ndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge�ndexeerd.".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b14677bf6c033592689fcdd9 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-5e1295051e5331fdf89b09b5 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 4. De Vlaamse minister, bevoegd voor de digitalisering, is belast met de uitvoering van dit besluit.
```

### flemish-klip-decree-2008 p-360d849d67e2c853a928d4f2 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
In het kader van het KLIP zullen er persoonsgegevens verwerkt worden. Het agentschap wordt hierbij aangewezen als de verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming).
In het kader van het KLIP worden persoonsgegevens verwerkt om het doel van het KLIP, vermeld in artikel 3, te realiseren en om de taken uit te voeren die door dit decreet aan het agentschap worden toegewezen.
```

### flemish-klip-decree-2008 p-a6bff9ea39f2525e70793d32 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen.
```

### flemish-klip-decree-2008 p-b28d94bda027d27dcda66b7c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 2. De Vlaamse Regering kan nadere regels vaststellen voor het bepalen en aanrekenen van kosten voor andere functionaliteiten van het KLIP.
```

### klip-fee-decree-2017 p-6f93ff5e6ddb81cc62229803 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 5, § 1, tweede lid, en § 2, gewijzigd bij het decreet van 17 januari 2014 en het besluit van de Vlaamse Regering van 18 maart 2016;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 16 juni 2017;
Gelet op advies 61.792/1/V van de Raad van State, gegeven op 4 augustus 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### klip-fee-decree-2017 p-ebd31c70529b645641435535 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m².
```

### klip-fee-decree-2017 p-ce4a3105d9fc7ac8b04ed4a3 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is.
```

### klip-fee-decree-2017 p-bc299b641db6edae23fe7011 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, kan de bedragen, vermeld in artikel 1 en 2, aanpassen met als doel de inkomsten en uitgaven van het KLIP in evenwicht te houden. Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro.
```

### klip-fee-decree-2017 p-cdd2f38406cc4d384dc499ba (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-fee-decree-2017 p-7ba42d4895f00703105b50d7 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-971a6d55b1076d174c45ac60 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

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
Dossiernummer : 2026013001
Naar boven
Naar boven
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-fc37b7b2fbb6a624608a8adb (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Titel
2026000794
30 JANUARI 2026. - Besluit van de Vlaamse Regering tot wijziging van twee besluiten van de Vlaamse Regering tot uitvoering van het GIPOD en van het KLIP
Bron: Vlaamse Overheid
Publicatie: 5 februari 2026
Nummer: 2026000794
bladzijde: 5456
Dossiernummer: 2026-01-30/01
Inwerkingtreding : 15 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
2017010315 2017013440
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-ecfe14413a6262a88d89394c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Inhoudstafel
```

### flemish-notification-acts-decree-2010-07-16 p-bfe240e6eb0e8dd0c042764d (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1� [1 ...]1;
2� [1 ...]1;
3� het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;
4� [1 ...]1;
5� [1 ...]1;
6� [1 ...]1;
7� [1 ...]1;
8� [1 ...]1;
9� [1 ...]1.
----------
(1)<BVR 2026-02-06/04, art. 1, 014; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 2. - Aanwijzing van meldingsplichtige handelingen met toepassing van artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening
```

### flemish-notification-acts-decree-2010-07-16 p-375aaa265ac8cf3039dde335 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 2.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-4a8fa66210f696033504f717 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 3.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-7cc1706f1d623f44e2ba8e86 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 4.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-1bbedd8eb09e0228c8e33e59 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 1
In dit artikel worden de noodzakelijke definities opgelijst. In het besluit tot bepaling van de handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden een aantal begrippen gedefinieerd. Deze worden - waar relevant - ook in dit besluit opgenomen. Nieuw hierin zijn de begrippen voortuin, zijtuin en achtertuin.
(Figuren niet opgenomen om technische redenen, zie B.St. van 10-09-2010, p. 57500)
```

### flemish-notification-acts-decree-2010-07-16 p-d4f28de97ae6a3419dd27906 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 2.
Binnenverbouwingen van vergunde (of vergund geachte) gebouwen die niet gepaard gaan met functiewijzigingen en/of het wijzigen van het aantal woongelegenheden hebben geen ruimtelijke impact op de omgeving. Een beoordeling door de vergunningverlenende overheid voor dergelijke werken is dan ook overbodig. Deze werken worden vrijgesteld van stedenbouwkundige vergunning als ze niet gepaard gaan met stabiliteitswerken. Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is. Omwille van de beperkte ruimtelijke impact van dergelijke werken kan de vergunningplicht vervangen worden door een verplichte melding.
Algemeen principe binnenverbouwingen :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Stabiliteitswerken worden gedefinieerd in artikel 4.1.1, 11� van de Vlaamse Codex Ruimtelijke Ordening werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen;
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
In deze context is vooral het laatste item relevant.
```

### flemish-notification-acts-decree-2010-07-16 p-824a84d2c3c8beff0b979212 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 3.
Het straatbeeld wordt in grote mate bepaald door de voorgevels en voortuinen. Het is dan ook aangewezen dat voor wijzigingen van voorgevels en werken ter hoogte van de voortuin de vergunningverlenende overheid nog een bepaalde opportuniteitsbeoordeling doet. De vergunningsplicht voor dergelijke werken blijft bestaan, met uitzondering van de relevante bepalingen in het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Handelingen in die delen van de tuin die niet of minder vanaf de openbare weg waarneembaar zijn (de achtertuin en in mindere mate ook de zijtuin), hebben een geringere impact en een meer gangbaar karakter. Hiermee worden onder meer gevat : de normale tuinaanhorigheden en werken aan de zij- en achtergevels. Voor deze handelingen is het niet of minder wenselijk dat de overheid hierover een opportuniteitsoordeel velt. De ruimtelijke kwaliteit wordt hier bewaard door de in het besluit opgenomen randvoorwaarden inzake o.m. minimale afstanden tot de perceelsgrenzen en maximale hoogtes en oppervlaktes.
Ook hier wordt om zelfde redenen als in artikel 1 een onderscheid gemaakt op basis van het al dan niet uitvoeren van stabiliteitswerken.
Algemeen principe verbouwingen van zijgevels en achtergevels en daken :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Ook hier wordt voor stabiliteitwerken verwezen naar de reeds vermelde definitie in de Vlaamse Codex Ruimtelijke Ordening.
Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft. Hiermee wordt niet het mathematische bouwvolume bedoeld, maar het werkelijke, fysisch aanwezige bouwvolume. Men kan dus geen gebouwonderdelen afbreken om elders bij te bouwen via de melding. Men kan ook geen nieuwe trappen of balkons of terrassen melden. Wat bijvoorbeeld wel kan is via een melding raam- en deuropeningen wijzigen die tevens de stabiliteit van het gebouw be�nvloeden.
```

### flemish-notification-acts-decree-2010-07-16 p-929df028d0619d80fa5ac73a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 4.
Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht. Volgende voorwaarden worden evenwel opgelegd :
- In de zijtuin dienen deze geplaatst te worden op minimaal 3 m van perceelsgrens;
- In de achtertuin dienen deze geplaatst te worden op minimaal 2 m van perceelsgrens;
- Het bijgebouw mag ook tot tegen de perceelsgrens voorzien worden, tegen bestaande, aanpalende bebouwing, voor zover men zich beperkt tot de bouwdiepte van de aanpalende bebouwing. Dit wordt mede gegarandeerd door te stellen dat er geen wijzigingen aan de scheidingsmuren kunnen worden uitgevoerd.
Dit artikel heeft betrekking op de veel voorkomende nevenvolumes die vaak in een tweede fase aan een hoofdgebouw worden bijgeplaatst in achter- of zijtuin. Voorbeelden hiervan zijn de gebruikelijke carport, de veranda, een annex waarin een bijkeuken voorzien wordt, een kleine uitbreiding van het gelijkvloerse volume van een rijwoning waarin de leefruimte wordt uitgebreid, e.a.
De ruimtelijke impact van een volume dat voldoet aan de gestelde voorwaarden is praktisch nihil waardoor een ruimtelijke beoordeling van een vergunningverlenende overheid een formaliteit wordt. Gelet op de voorgestelde maximale afmeting in combinatie met de inplantingsvereisten wordt het nevenkarakter van het bijgebouw ten opzichte van het hoofdgebouw gegarandeerd en blijft de ruimtelijke impact op aanpalenden en omgeving beperkt. Omwille van andere regelgeving (vb. energieprestatieregelgeving) en de veelvoorkomende combinatie met constructieve binnen- of gevelwerken, kunnen dergelijke werken niet vrijgesteld worden van de vergunningplicht.
De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen.
Voor bedrijfswoningen blijft de decretale volumebepaling de bovengrens, het artikel 4.3.6. van de Vlaamse Codex Ruimtelijke Ordening is daarin bepalend.
Voor zonevreemde woningen verwijzen we naar de toelichting bij artikel 6.
```

### flemish-notification-acts-decree-2010-07-16 p-41ea66e65c81b14daca68b97 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 5.
Voor verbouwings- en uitbreidingswerkzaamheden aan een bestaand, hoofdzakelijk vergund industrieel of ambachtelijk bedrijf in industriegebied wordt de vergunningsplicht onder bepaalde voorwaarden vervangen door de meldingsplicht. Gelet op de aard en het karakter van industrieterreinen en op de restricties die in de voorwaarden van dit besluit worden gesteld, naar hoogtes en inplantingswijze, is de meerwaarde van een bijkomende ruimtelijke beoordeling beperkt. Voor die gevallen waarbij een beoordeling een vrijwaring van de goede ruimtelijke ordening zou betekenen kunnen de nodige restricties in de milieuvergunning worden opgelegd. De koppeling met een milieuvergunning klasse I of klasse II is dan ook een vereiste opdat dit artikel kan toegepast worden.
Dit artikel is enkel van toepassing op gebouwen die in functie staan van de industri�le of ambachtelijke bedrijvigheid, met uitsluiting van een bedrijfswoning. Het is niet toepasbaar op de complementaire dienstverlenende bedrijven ten behoeve van de andere industri�le bedrijven.
```

### flemish-notification-acts-decree-2010-07-16 p-ffff528a9d91c1b7b359f400 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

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
Dossiernummer : 2010071629
Naar boven
Naar boven
```

### flemish-notification-acts-decree-2010-07-16 p-6810c1a8880974de5042dda3 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Titel
2010035576
16 JULI 2010. - Besluit van de Vlaamse Regering betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)
Bron: Vlaamse Overheid
Publicatie: 10 september 2010
Nummer: 2010035576
bladzijde: 57496
Dossiernummer: 2010-07-16/29
Inwerkingtreding : 1 december 2010
13 gearchiveerde versies
6 uitvoeringbesluiten
```

### flemish-notification-acts-decree-2010-07-16 p-093ff02d7b4c36234c9a8ab6 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5043469aa1680d523713ee2a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.2, §1, eerste lid, vervangen bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 17 mei 2024;
- het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, artikel 134.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.591/1 gegeven op 24 december 2024 met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-9577bc8fee6fbbd1487ca55a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Gewijzigd toepassingsgebied stedenbouwkundige vrijstellingen en meldingen
Sinds de totstandkoming van zowel het Vrijstellingenbesluit1 als het Besluit Meldingen2, zijn deze besluiten één keer grondig gewijzigd, nl. met een besluit van 15 juli 2016. Andere wijzigingen waren eerder punctueel van aard. Het in vraag stellen van het onderliggend systeem kwam daarbij nooit aan de orde.
Meer dan tien jaar nadat bovenvermelde indeling in werking trad, drong een nadenken over dit systeem zich op. Door de verschillende afzonderlijke wijzigingen, bleek het onderscheid tussen wat vrijgesteld, wat meldingsplichtig en wat (niet-)vergunningsplichtig is, niet steeds helder.
Bijgevolg werden reeds keuzes naar voor geschoven in de Mededeling aan de Vlaamse Regering betreffende de "Conceptnota bijsturing van de regelgeving inzake de omgevingsvergunning"3.
Daarnaast bekrachtigde de Vlaamse Regering op 17 mei 2024 het Verzameldecreet Omgeving 20244.
In uitvoering van de conceptnota, voorzag dit decreet in een wijziging van het toepassingsgebied van vrijstellingen en meldingen bij stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.5 Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact6.
De memorie van toelichting bij het Verzameldecreet Omgeving 20247 gaf reeds aan dat de herijking van het systeem van vrijgestelde en meldingsplichtige handelingen [en de vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau] gepaard zou gaan met een aanpassing van Vrijstellingenbesluit en het Besluit Meldingen.
De memorie geeft aan dat de melding als eenvoudig instrument thans zijn meerwaarde grotendeels lijkt verloren te hebben, terwijl een melding nog steeds de opmaak van een plan - al dan niet met architect - en de samenstelling van een dossier vereist. Daarom wordt het instrument van de melding voor stedenbouwkundige handelingen geheroriënteerd naar tijdelijke handelingen waarvoor een melding aangewezen is.
De wijzigingen rond meldingen (artikel 4.2.2 VCRO) moeten samen gelezen worden met de wijzigingen rond vrijgestelde stedenbouwkundige handelingen (artikel 4.2.3 VCRO)
Deze herijking brengt een verschuiving met zich mee van stedenbouwkundige handelingen, die thans via meldingsplicht geregeld worden, richting vrijstelling of richting vergunningsplicht.
Naast de decretaal voorziene meldingsmogelijkheid voor zorgwonen, wordt de melding voorbehouden voor tijdelijke handelingen.
Dat betekent ook dat de permanente handelingen, die momenteel in het Besluit Meldingen zijn opgenomen, ofwel opgenomen worden in het Vrijstellingenbesluit, ofwel vergunningsplichtig worden.
Dit heeft tot gevolg dat een aantal definities niet langer opgenomen worden, aangezien de termen in kwestie niet langer opgenomen zijn in het Besluit Meldingen.
2. Bespreking van de handelingen die niet langer opgenomen worden in het besluit Meldingen
=> Oud artikel 2.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden binnen in hoofdzakelijk vergunde of vergund geachte gebouwen.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen. Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit.
=> Oud artikel 3.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-2a0260a992b8ec440126864a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden aan zijgevels, achtergevels en daken van hoofdzakelijk vergunde of vergund geachte gebouwen.
Ook hier betreft het permanente handelingen, die worden vrijgesteld gelet op de geringe impact en omvang van de handelingen. Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren.
=> Oud artikel 4.
Dit artikel voorzag dat
"Voor de oprichting van bijgebouwen die aangebouwd zijn aan de hoofdzakelijk vergunde of vergund geachte woning, wordt de vergunningsplicht vervangen door een verplichte melding als aan de volgende voorwaarden voldaan is.
1° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
2° het aantal woongelegenheden blijft ongewijzigd;
3° de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen bedraagt maximaal 40 vierkante meter;
4° de gebouwen worden geplaatst in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen;
5° de hoogte is beperkt tot 4 meter.
In afwijking van 4°, mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw ook opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. Voor de toepassing van dit artikel worden als bijgebouwen beschouwd: de fysiek aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw.".
Dit is een permanente handeling. Uit contacten met lokale besturen blijkt dat ze het vaakst bij deze melding een weigering van aktename moeten verrichten.
Een opname in het Vrijstellingenbesluit is dan ook niet aangewezen.
Burgers zouden onwetend talrijke overtredingen begaan, die vaak ook niet regulariseerbaar zouden blijken te zijn, wegens strijdigheid met lokale voorschriften of voorschriften van verkavelingen. Dit leidt tot rechtsonzekerheid en moeilijkheden bij een latere verkoop van de woning.
Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden. Deze vergunningsprocedure zal quasi steeds verlopen zonder openbaar onderzoek. De vertraging die op zal treden door van een meldingsprocedure over te schakelen op een vergunningsprocedure is dan ook eerder beperkt.
=> Oud artikel 5.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen in zeehavengebied.
Het verschil met de handelingen in zeehavengebied die vrijgesteld zijn (art. 4.1 t.e.m. art. 4.4 Vrijstellingenbesluit) is zeer miniem, en heeft enkel betrekking op de maximale (grond)oppervlakte.
Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling.
De bespreking van de overheveling van meldingsplichtige naar vrijgestelde handelingen in het licht van het standstill-beginsel van artikel 23 van de Grondwet gebeurt in het verslag bij het huidig wijzigingstraject m.b.t. het Stedenbouwkundig Vrijstellingenbesluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-631bd534d3e15baaeb92ee88 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
3. Bespreking van de inwerkingtreding
Handelingen die gemeld zijn voor de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van melding. Aangezien meldingen snel behandeld worden, zal dit een korte overgangstermijn zijn.
Voorliggend besluit voorziet tevens in de inwerkingtreding van artikel 71 en 79 van het Verzameldecreet Omgeving 2024, die het toepassingsgebied van de stedenbouwkundige meldingen wijzigen. De Vlaamse Regering kreeg immers delegatie om deze datum te bepalen.
Een inwerkingtreding van het besluit wordt voorzien op 1 maart 2026.
De wijzigingen aan het Besluit Meldingen dienen samen gelezen te worden met de voorgestelde wijzingen van het Stedenbouwkundige Vrijstellingenbesluit en het Besluit m.b.t. de limitatieve lijst gemeentelijke vergunningsplichten.
_______
Nota's
1 Besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, B.S. 10 september 2010.
2 Besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening, B.S. 10 september 2010.
3 VR 2022 1102 MED.0045/1TER.
4 Decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, B.S. 10 juli 2024.
5 Wijziging van artikel 4.2.2 VCRO.
6 Wijziging van artikel 4.2.3 VCRO.
7 Parl.St. Vl.Parl. 2023-24, nr. 2182/1.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-9385cba007452095d9522776 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van voor het publiek toegankelijke vogelkijkhutten , met een oppervlakte van maximum zes vierkante meter en een maximale hoogte van zes meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0642fcdaf89b6abda839df3c (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volgende handelingen in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen:
1° gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan;
2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;
3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting
4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° toegangspoorten en open afsluitingen tot een hoogte van twee meter;
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt en voor zover het hemelwater dat op de niet-overdekte constructies valt, niet wordt afgevoerd van het eigen terrein. De overloop van een zwembad mag worden aangesloten op de riolering. Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;
8°/1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in de tuin, op een gevel of op een plat dak, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;
9° de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in artikel 12/1.3;
9°/1 ...;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. De maximale hoogte is beperkt tot 3,5 meter; Het hemelwater dat op de bijgebouwen valt, wordt niet afgevoerd van het eigen terrein;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet zichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e07906a3f54ffa68effa23da (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen.
14° gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-73566ae9256c5c4618935a55 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° de handelingen, vermeld in artikel 3.1, 1° tot en met 5° en 7°/2 tot en met 13°, worden volledig uitgevoerd binnen een straal van 30 meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw;
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
3° ...;
4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-774b07d9e24996c05c6ddb79 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-930218ccc00746b9a41c570e (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-038645ef0d7587a8a7c16a23 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ab72ed32d0f32333ec24c9df (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of wordt niet afgevoerd van het eigen terrein;
c) de constructies zijn niet gelegen in een van de volgende gebieden:
1) ...;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen;
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;
4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-2cace99cd11983f6afba920a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Punt 7°
Er wordt verduidelijkt dat een zijgevel niet gericht is naar een voorliggende weg.
Punt 8°
Er wordt een definitie van projectzone toegevoegd. De projectzone is het gebied waar de van de gehele, van vergunning vrijgestelde stedebouwkundige handeling, wordt opgetrokken. De projectzone kan verschillende percelen omvatten.
HOOFDSTUK 2 Handelingen in, aan en bij woningen
Artikel 2. (artikel 2.1 Vrijstellingenbesluit)
Punt 1° (art. 2.1, 2° Vrijstellingenbesluit)
Momenteel geldt er een vrijstelling voor “handelingen zonder stabiliteitswerken en zonder wijziging van het fysiek bouwvolume aan zijgevels, achtergevels en daken”.
Hier worden drie inhoudelijke wijzigingen aangebracht aan de vrijstelling voor zijgevels, achtergevels en daken.
Bij besluit van de Vlaamse Regering van 6 juni 2024 werd het aanbrengen van isolatie aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt, vrijgesteld van vergunning; onder verwijzing naar de Vlaamse langetermijn-renovatiestrategie voor gebouwen 2050. Hierbij worden geen voorwaarden voorzien naar soort afwerking, materialen, uitzicht,… Men kan dus, in geval van vrijgesteld isoleren, een voorgevel veranderen van gevelsteen in crepi of omgekeerd.
Echter, dit had echter het ongewenste gevolg dat men wel de voorgevel van uitzicht kon wijzigen indien men isolatie aanbracht, maar dat dit vergunningsplichtig is zonder isolatiewerken.
Bijgevolg en ten eerste wordt deze vrijstelling uitgebreid naar àlle gevels, niet louter de zij- en achtergevels.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld van de vergunningsplicht gelet op de geringe impact en omvang van de handelingen.
Punt 2° (art. 2.1, 2/1° Vrijstellingenbesluit)
Zoals aangegeven is sinds de inwerkingtreding van het besluit van de Vlaamse Regering van 7 juni 2024 het aanbrengen van isolatie aan de buitenzijde van gevels en daken vrijgesteld van de vergunningsplicht.
Door de formulering rees bij sommigen de vraag of de afwerking inbegrepen was in de vrijstelling. Vanzelfsprekend was het de bedoeling om de afwerking mee vrij te stellen, zoniet heeft de vrijstelling geen zin. Dit wordt dan ook verduidelijkt. De afwerking kan ook in een ander gevelmateriaal zijn dan de oorspronkelijke gevel had. Het betreft niet enkel de afwerking van de vlakke wand, maar ook van de randen.
Daarnaast voorziet dit punt tevens dat de vrijstelling voor het aanbrengen van isolatie niet geldt voor bepaalde erfgoedpanden. Voortaan worden de uitzonderingen op de vrijstellingen inzake erfgoed gebundeld in artikel 2.2, 6° Vrijstellingenbesluit. Gelet op die bundeling, wordt de uitzondering voor erfgoed hier opgeheven.
Punt 3° (art. 2.1, 3° Vrijstellingenbesluit)
Huidig artikel 2.1, 3° handelt over zonnepanelen of zonneboilers op een plat dak of iets boven de dakrand, en zonnepanelen of zonneboilers geïntegreerd in het hellende dakvlak.
Sinds 17 april 2025 zijn ook stekkerzonnepanelen toegelaten in Vlaanderen. Deze zonnepanelen kunnen worden bevestigd aan gevels of aan balkonafsluitingen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-4855c3f73881fb555dd4389d (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Hoewel deze aanzien kunnen worden als gebruikelijke technische constructies wordt thans een specifieke vrijstelling voorzien, om alle twijfel weg te nemen.
Punt 4° (art. 2.1, 4° Vrijstellingenbesluit)
Voortaan worden alle binnenverbouwingen (zonder functiewijziging of wijziging van het aantal woongelegenheden) vrijgesteld van vergunning. De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen.
Punt 5° (art. 2.1, 8° Vrijstellingenbesluit)
Artikel 2.1, 8°, bevat de vrijstelling voor de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Ook warmtepompen en airco’s worden beschouwd als niet-overdekte constructies, en zouden in zij- en achtertuin tot op 1 meter van de perceelsgrens geplaatst kunnen worden.
Sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 geldt een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Deze twee meter werd ingegeven vanuit de bekommernis om geluidsoverlast in te perken.
Om te voorkomen dat bovengrondse onderdelen van warmtepompen en airco’s in zij- of achtertuin toch geplaatst zouden worden op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, wordt expliciet voorzien dat de vrijstelling voor de plaatsing van niet-overdekte constructies niet geldt voor die bovengrondse onderdelen.
Op die manier wordt ook hier rekening gehouden met mogelijke geluidshinder.
Bovendien is de plaatsing ervan binnen gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen of aan niet-beschermde maar in de vastgestelde inventaris van bouwkundig erfgoed-opgenomen gebouwen niet vrijgesteld (zie artikel 2.2, 6°)
Punt 6° (art. 2.1, 8/1° Vrijstellingenbesluit)
Zoals aangegeven geldt er sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s.
Dit betekent echter niet dat zij niet langer beschouwd zouden worden als een gebruikelijke technische constructie, die onder voorwaarden vrijgesteld zijn (zie artikel 2.1, 14°).
Sommigen zouden echter van oordeel kunnen zijn dat aangezien warmtepompen en airco’s letterlijk vermeld zijn in punt 8°/1, een plaatsing op het plat dak niet langer vrijgesteld zou zijn .
Om hierover geen discussie te laten bestaan, wordt de plaatsing op een plat dak expliciet vrijgesteld in punt 8°/1.
Daarnaast wordt niet langer gesproken over ‘in een voortuin, een zijtuin en een achtertuin’ maar over ‘de tuin’ – waardoor elk soort tuin gevat wordt.
Idem voor gevel, ook hierdoor wordt elk soort gevel gevat (plaatsing tegen de voorgevel kon immers ook op basis van artikel 2.1, 14°).
Punt 7° en 8° (art. 2.1, 9° en 9°/1 Vrijstellingenbesluit)
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e692e8f95ca8cde8928c88f7 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Punt 9° en 9°/1, van artikel 2.1 Vrijstellingenbesluit gaan over vergunningsplichtig blijven van overwelven of inbuizen van grachten en waterlopen, behalve in geval van een overwelving of inbuizing van een baangracht (onder bepaalde voorwaarden).
De vrijstelling voor inbuizing of overwelving van baangrachten geldt in volgende gevallen:
Aan en bij hoofdzakelijk vergunde of vergund geachte woningen (artikel 2.1, 9° en 9°/1 )
Dus niet voor onbebouwde percelen of nog niet vergunde woningen
Aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen (artikel 3.1, 8° en 8/1°)
Dus niet voor onbebouwde percelen of nog niet vergunde gebouwen
Toegang tot agrarische bedrijfsgebouwen en percelen voor land- en tuinbouw in agrarisch gebied (artikel 5.2, 3° en 3°/1)
Dus niet voor een landbouwperceel gelegen in een niet agrarische bestemming.
In welbepaalde plannen (o.a. landinrichtingsprojecten, natuurinrichtingsprojecten, beheer-plannen, ruilverkavelingen) (artikel 6.2 )
Toegang tot installaties van algemeen belang (artikel 11.7)
Bedoeling van de regeling was om de noodzakelijke toegang naar een woning of gebouw of terrein te vrijwaren, zij het voor baangrachten.
Gezien deze doelstelling niet helemaal bereikt wordt, wordt thans de vrijstelling voor het overwelven of inbuizen van een baangracht opgenomen in hoofdstuk 12/1, zodat deze niet gekoppeld is aan een welbepaald gebouw of gebied.
Vandaar dat punt 9°/1 wordt opgeheven, en de verwijzing in punt 9° wordt aangepast.
Punt 9° (art. 2.1, 14° Vrijstellingenbesluit)
Daar artikel 2.1, 3° Vrijstellingenbesluit de vrijstelling bevat voor de plaatsing van zonnepanelen en zonneboilers en punt 8/3° deze inzake de bovengrondse onderdelen van warmtepompen en airco’s, worden zonnepanelen, zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s uitgesloten van de vrijstelling, opgenomen in punt 14° (vrijstelling voor gebruikelijke technische constructies aan of op een woning).
Dit heeft tot gevolg dat bij plaatsing op een plat dak de afstand van twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur geldt.
Artikel 3. (artikel 2.2 Vrijstellingenbesluit)
Punt 1°
Door de wijziging van artikel 2.2 bij besluit van 7 juni 2024 is er in artikel 2.2 sprake van zowel “tot” als “tot en met”.
Voor deze wijziging was er alleen sprake van ‘tot’, waarbij dit gelezen werd als ‘tot en met’.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-5bdd3ceba6c2aa7471c5fa5c (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 27 november 2015 en 7 juni 2023, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° in punt 7/2° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
6° in punt 8° wordt de zinsnede “vermeld in punt 8°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3 van dit besluit”;
7° punt 8°/1 wordt opgeheven;
8° aan punt 10° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-96fa612104af220317177dd4 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 3.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 3.1, 1° tot 5°” vervangen door de zinsnede “artikel 3.1, 1° tot en met 5°”;
2° er wordt een punt 4° toegevoegd, dat luidt als volgt:
“4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.”.
```

### flemish-housing-code-government-decree-2021 p-e52c68a7b91f97f64d01565f (context by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
In dit deel wordt verstaan onder:
1° initiatiefnemer: een instantie als vermeld in artikel 5.55 van de Vlaamse Codex Wonen van 2021;
2° renovatie: de uitvoering van structurele of bouwfysische ingrepen die aan al de volgende voorwaarden voldoen:
a) de ingrepen hebben betrekking op de infrastructuur, op de collectieve of individuele dienstgebouwen of op de technische uitrusting van het woonwagenterrein of de dienstgebouwen;
b) de ingrepen worden uitgevoerd voor het volledige woonwagenterrein of voor alle standplaatsen of dienstgebouwen die in dezelfde fase zijn gerealiseerd.
```

### flemish-housing-code-government-decree-2021 p-ec0cc7802fffc98fb83c272f (cited by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De toekenning van de subsidie is afhankelijk van de naleving van de normen die de minister vaststelt voor een minimale uitrusting met individuele en collectieve nutsvoorzieningen, voor de wegen-, riolerings- en omgevingswerken, voor de individuele en collectieve dienstgebouwen, voor de standplaatsen en voor het beheer.
```

### flemish-housing-code-government-decree-2021 p-94b484428ac50f0feb0b0c50 (cited by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De subsidie voor de individuele of collectieve nutsvoorzieningen, de individuele of collectieve dienstgebouwen en de wegen-, riolerings- en omgevingswerken bedraagt ten hoogste 55.000 euro per standplaats. Dat bedrag wordt gekoppeld aan de ABEX-index en jaarlijks aangepast in de maand januari met als basis de ABEX-index van 1 januari 2016.
```

### flemish-housing-code-government-decree-2021 p-e6fadf0725efdad1b7aecd89 (context by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De subsidiebedragen die toegestaan zijn met toepassing van dit deel, worden verleend met inachtneming van de voorwaarden van het Besluit nr. 2012/21/EU van de Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen.
Het agentschap voert op geregelde tijdstippen, en ten minste om de drie jaar, controles op overcompensatie uit. In geval van een overcompensatie vordert het agentschap het overschot terug. Als het bedrag van de overcompensatie niet meer bedraagt dan 10% van het bedrag van de gemiddelde jaarcompensatie, mag de overcompensatie naar de volgende periode worden overgedragen en op het voor die periode te betalen compensatiebedrag in mindering worden gebracht.
```

### flemish-housing-code-government-decree-2021 p-2f10d5be94d5da96c7657f3f (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Binnen de perken van de kredieten die daarvoor op de begroting van de Vlaamse Gemeenschap vastgelegd zijn, wordt aan een erkende woonmaatschappij een tussenkomst in de huurprijs toegekend voor elke sociale huurwoning die de erkende woonmaatschappij inhuurt en die ze onderverhuurt.
De tussenkomst in de huurprijs van de woning wordt berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 6.47;
2° C: 10% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
De marktwaarde, vermeld in het tweede lid, 1°, verminderd met 10%, en de marktwaarde, vermeld in het vijfde lid, 1°, verminderd met 25%, wordt geplafonneerd op:
1° 610 euro als de woning een kamer is;
2° 762 euro voor een woning met één slaapkamer;
3° 915 euro voor een woning met twee slaapkamers;
4° 1067 euro voor een woning met drie slaapkamers;
5° 1143 euro voor een woning met vier of meer slaapkamers.
De bedragen, vermeld in het derde lid, worden in voorkomend geval verhoogd met 10% als de woning ligt in een van de gemeenten, vermeld in artikel 5.166, §1, vijfde lid. De bedragen vermeld in het derde lid, worden gekoppeld aan het gezondheidsindexcijfer 135,76 van oktober 2025 (basis 2013) en worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing. Het resultaat wordt naar boven afgerond tot op twee cijfers na de komma.
In afwijking van het tweede lid wordt de tussenkomst in de huurprijs van de woning die wordt ingehuurd met toepassing van boek 5, deel 2, titel 1/2, berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 5.47/3, §1, zesde lid;
2° C: 25% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
```

### flemish-housing-code-government-decree-2021 p-429e2602aec6ba7f0bd51c67 (cited by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
De subsidies uit het Vlaams Klimaatfonds en het Sociaal Klimaatfonds die via het begrotingsartikel QF0-1QDB2QK-IS aan de VMSW ter beschikking worden gesteld, om een premie te verstrekken als vermeld in artikel 5.51, kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden voor de energetische renovatie en herbouw van sociale huurwoningen en basiskoten in eigendom van woonmaatschappijen.
De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd.
De voorwaarden, vermeld in het tweede lid, gelden niet voor het verstrekken van de premie voor een individuele warmtepompboiler als vermeld in artikel 5.51, §2, eerste lid, 23°, en de premie voor elektrische sturing en regeling van elektrische boilers en accumulatoren als vermeld in artikel 5.51, §2, eerste lid, 27°.
Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;
2° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 5000 m² bedraagt, ligt het project buiten overstromingsgevoelig gebied of wordt aangetoond dat voldoende maatregelen worden genomen om overstromingsveilig te bouwen;
3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd. Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling. Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal.
In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt en dat is gebaseerd op de verordening (EU) 2020/852 van het Europees Parlement en de Raad van 18 juni 2020 betreffende de totstandbrenging van een kader ter bevordering van duurzame beleggingen en tot wijziging van Verordening (EU) 2019/2088.
Voor de premie, vermeld in artikel 5.51, §2, toont de woonmaatschappij voor een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, aan dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet overschrijdt.
```

### flemish-housing-code-government-decree-2021 p-b6ccfdc752996e6e4dccc946 (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Een herbouw komt niet in aanmerking voor de premie, vermeld in artikel 5.51, als:
1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;
2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;
3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw.
Bij de berekening van de premie van een herbouw kunnen aaneengesloten percelen die in eigendom zijn van dezelfde woonmaatschappij, als een geheel beschouwd worden. De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.
```

### flemish-housing-code-government-decree-2021 p-1c8d2cb15caeacab7a30df5c (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
§4. De woonmaatschappij kan de premie, vermeld in artikel 5.51, §1, per woning of kamer- of basiskotenwoning maar één keer aanvragen. Nadat ze de premie heeft verkregen, kan ze geen andere premies als vermeld in artikel 5.51, §2, aanvragen.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 1° tot en met 8°, verstrekt, kan de VMSW gedurende vijf jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie voor dezelfde woning of kamer- of basiskotenwoning verstrekken.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 9° tot en met 27° verstrekt, kan ze gedurende tien jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie verstrekken voor dezelfde woning of kamer- of basiskotenwoning.
```

### flemish-housing-code-government-decree-2021 p-9d2ae7fe732847dfac63479e (cited by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
De woonmaatschappij voegt de volgende documenten bij de premieaanvraag:
1° het digitaal ondertekende en volledig ingevulde typeformulier dat de VMSW ter beschikking stelt;
2° het gunningsdossier;
3° in voorkomend geval een kopie van de goedgekeurde plannen en de omgevingsvergunning;
4° in voorkomend geval het EPC van de toestand vóór de aanvang van de werkzaamheden;
5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;
6° in voorkomend geval, de verklaring van de woonmaatschappij dat het project buiten overstromingsgevoelig gebied ligt, of dat voldoende maatregelen zijn genomen om overstromingsveilig te bouwen;
7° in voorkomend geval, de verklaring van de woonmaatschappij dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet wordt overschreden als de uitgevoerde werken betrekking hebben op herbouw, ontmanteling of ingrijpende energetische renovaties;
8° in voorkomend geval, de verklaring van de woonmaatschappij, volgens het sjabloon dat de VMSW ter beschikking stelt, dat er maatregelen zijn genomen zodat de oververhittingsindicator, vermeld in punt 7°, de grens, vermeld in punt 7°, niet overschrijdt, als de uitgevoerde werken betrekking hebben op renovaties en niet-vergunningsplichtige werken, andere dan de werken, vermeld in punt 7°.
Op het moment dat de woonmaatschappij de eerste vorderingsstaat ontvangt, bezorgt ze de volgende documenten aan de VMSW:
1° de bestelbrief;
2° de vorderingsstaat in kwestie;
3° een foto van het werfbord dat beantwoordt aan de communicatierichtlijnen voor steun vanuit Europese middelen.
Na de voltooiing van de werkzaamheden bezorgt de woonmaatschappij de volgende documenten aan de VMSW:
1° een kopie van de vorderingsstaten over de investeringskosten die in aanmerking worden genomen;
2° het EPC of EPC bouw na de uitvoering van de werkzaamheden;
3° de EPB-aangifte met ventilatieprestatieverslag in geval van vergunningsplichtige werkzaamheden;
4° het merk, het type en de nodige technische specificaties van de systemen die toegepast worden in geval van niet-vergunningsplichtige werkzaamheden;
5° de verklaring van de woonmaatschappij dat ze voor de subsidiabele werkzaamheden al dan niet een subsidie van een andere overheid of instantie heeft aangevraagd, heeft ontvangen of zal aanvragen met, in voorkomend geval, de vermelding van het bedrag;
6° het ingevulde sjabloon van een dimensioneringsnota, dat door de VMSW ter beschikking stelt, als de premie, vermeld in artikel 5.52, tweede lid, 9°, wordt aangevraagd.
```

### flemish-housing-code-government-decree-2021 p-ed7347ae72dc041804c1e6bd (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Een subsidie kan worden toegekend aan de initiatiefnemers voor de aanleg of aanpassing van wooninfrastructuur, in het bijzonder:
1° bouwrijp maken van gronden en, alleen voor verrichtingen voor de realisatie en de instandhouding van sociale koopwoningen in een gemengd sociaal woonproject als vermeld in artikel 5.60, sloop van de aanwezige constructies;
2° uitvoering van infrastructuurwerken;
3° oprichting van gemeenschapsvoorzieningen;
4° ...
De subsidie voor de verrichtingen, vermeld in het eerste lid, wordt verstrekt aan de volgende initiatiefnemers:
1° de woonmaatschappijen;
2° ...
3° ...
4° ...
5° ...
De VMSW kan de financiering, vermeld in het eerste lid, ook zelf aanwenden volgens dezelfde voorwaarden.
In afwijking van het tweede lid kan de subsidie voor de verrichtingen, vermeld in het eerste lid, worden verstrekt aan gemeenten en intergemeentelijke samenwerkingsverbanden als vermeld in deel 3, titel 3, van het decreet van 22 december 2017, als ze ter uitvoering van artikel 5.58 van dit besluit optreden als aanbestedende overheid bij een project van een woonmaatschappij.
Een project dat alleen de realisatie van nieuwbouwwoningen omvat, komt in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2° .
Andere projecten dan de projecten, vermeld in het vijfde lid, komen alleen in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2°, als al de volgende voorwaarden vervuld zijn:
1° de infrastructuurwerken zijn technisch noodzakelijk om de beoogde renovatiewerken en eventuele andere verrichtingen aan de sociale huurwoningen en basiskoten te volbrengen. De minister kan het begrip technische noodzakelijkheid nader omschrijven;
2° de woningen op de projectfiche die worden gerenoveerd, ondergaan een renovatie van de buitenschil waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omsluiten en aan de buitenomgeving grenzen, wordt geïsoleerd;
3° de infrastructuur wordt heraangelegd om het openbaar domein opnieuw in te richten, waarbij aan de volgende voorwaarden wordt voldaan:
a) het betreft een integrale aanpak van het volledige, grotere samenhangende geheel;
b) de aanpassingen aan het gabarit en de aanleg van rijwegen, voetpaden, pleinen en groene ruimtes worden doorgevoerd om de leefbaarheid, veiligheid, verkeersveiligheid, toegankelijkheid, sociale controle en de eisen op het gebied van parkeren te verbeteren;
```

### flemish-permit-free-acts-decree-2010-07-16 p-b591c00fb6064d6904de20ae (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 6.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel [3 of poel voor amfibie�n]3 met een maximale oppervlakte van 100 vierkante meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 19, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 15, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 14, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 7. - Tijdelijke handelingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3� de maximale hoogte is beperkt tot 3,5 meter;
4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1� [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2� de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3� de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4� de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-97c99f2d51ddf382ce7f4ba4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel of poel voor amfibieën met een maximale oppervlakte van 100 vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-18dc736d0ae7d5a619e93129 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de werk- en werfstrook die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning of niet vergunningsplichtig zijn;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b541768d2287376dc4b720b1 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de herinrichting van de volgende al dan niet omheinde terreinen, als er geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;
4°/1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen met ondergrondse of bovengrondse installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt.
9° dienstenzones langs autosnelwegen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-0f2de4a9febfdadfb096ade4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 6.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, worden tussen het woord “veedrinkpoel” en de woorden “met een” de woorden “of poel voor amfibieën” ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-decree-2010-07-16 p-02e7896b6eaeed592ba5f2ea (context by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12.3.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van allerlei installaties met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie als voldaan is aan al de volgende voorwaarden :
1� het betreft geen gebouwen of delen van gebouwen;
2� de plaatsing gebeurt op daken;
3� de hoogte van de installaties op elk punt boven de dakrand is kleiner dan de afstand tot de dakrand of tot minstens ��n van de in een bepaalde richting gelegen dakranden van het gebouw en de aangrenzende gebouwen;
4� de maximale hoogte van de installaties is beperkt tot vijf meter boven de dakrand van het dak waarop de installaties zich bevinden.]1
----------
(1)<BVR 2018-09-28/07, art. 25, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-6fa19445bfbc2db0c1c94161 (cited by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12.4.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.]1
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.]3
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 31, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 26, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 12/1. [1 Diverse vrijstellingen]1
----------
(1)<BVR 2024-06-07/26, art. 19, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e419a703d7502fac7bf3f467 (context by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12/1.1.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reli�fwijzigingen als aan al de volgende voorwaarden is voldaan:
1� het terrein ligt niet in [3 een van de volgende gebieden:
a) een gebied dat ruimtelijk kwetsbaar is;
b) een gebied dat erosiegevoelig is;
c) een gebied dat aangeduid is in bijlage IV of V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, geco�rdineerd op 15 juni 2018]3;
2� [2 de aard van het terrein kan wijzigen, maar de functie van het terrein wijzigt niet;]2
3� [4 het totale volume van de reli�fwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft]4;
4� de hoogte of diepte van de reli�fwijziging is op elk punt kleiner dan een halve meter;
5� de reli�fwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.]1
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1� de diepte van de reli�fwijziging is op elk punt kleiner dan 70 centimeter;
2� de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.]4
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 32, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 27, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2022-11-25/07, art. 21, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2026-02-06/03, art. 24, 023; Inwerkingtreding : 01-03-2026>
```

