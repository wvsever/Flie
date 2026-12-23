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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-51093f40-687c-4f16-88f8-18d92426e728

- inputSha256: `5f98bf72c10e2da32fddeca7b50bab9479924cefc05a8d1a4b7def2cfd9128db`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (cited), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51093f40-687c-4f16-88f8-18d92426e728","kind":"threshold","title":"Brudalex art. 5.1 replacing rubric 28 of the Brussels classified-installations list: a worksite for the construction, conversion or demolition of buildings outside the public road network or of engineering structures using installations with a total motive power above 50 kW, or for the conversion or demolition of more than 500 m² gross of a building, engineering structure or pipeline whose building permit was issued before 1 October 1998, is a class 3 installation (rubric 28.1, covering installations in other rubrics except in-situ waste disposal, explosives stores and remediation worksites); sewer-renovation worksites using the polymer liner (kous) method, except repairs of branch connections, are class 3 (rubric 28.2)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"28.1 Werf voor:\n- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;\n- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;\nmet inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :\n- de in-situ afvalverwijderingsinrichting,\n- de opslagplaats voor springstoffen,\n- saneringswerven Chantier de :"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-895a0d6ef656bb76996426f5","quote":"- 3 Chantiers/Werven"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-895a0d6ef656bb76996426f5","quote":"28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3"}],"actor":{"text":"Contractor or client running a building, conversion or demolition worksite, or a sewer-relining worksite, in the Brussels-Capital Region.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Treats the worksite as a classified installation of class 3 under rubric 28.1 or 28.2 when it meets the description.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Rubric 28.1: construction, conversion or demolition of buildings outside the public road network, or of engineering structures, with installations of total motive power above 50 kW; or conversion or demolition of more than 500 m² gross of a building, engineering structure or pipeline whose building permit was issued before 1 October 1998; including installations in other rubrics.","evidenceIds":["e2"]},{"text":"Rubric 28.2: sewer-renovation worksites using the liner method with polymer.","evidenceIds":["e4"]}],"exceptions":[{"text":"Rubric 28.1 does not cover in-situ waste disposal installations, explosives stores and remediation worksites (these keep their own rubrics); rubric 28.2 excludes repairs of branch connections.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"More than 50 kW total motive power; more than 500 m² gross; building permit before 1 October 1998.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels decree of 4 March 1999 listing classified installations (classes IB, IC, ID, II and III); the table lost the superscript of m² in extraction ('100 m' is read as 100 m²). The rubrics may have been amended since 2016; the consolidated classification list was not read and the current wording on 9 December 2026 was not verified.","The class shown ('3') is read from the bilingual table row '- 3 Chantiers/Werven' in the next passage; what class 3 entails (prior declaration to the municipality under the permits ordinance) was not read here. Art. 3.7.1 § 3 exempts holders of waste from building and demolition sites that need no declaration or permit from most sorting duties (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5805c998-069a-4da8-8ce9-0fd3503119e5

- inputSha256: `9a1ac9271290ed63dbec7f4576af79aee420f26122a0cafcd905914f3c7a381a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (cited), brussels-brudalex-2016/p-d8133f9b5bb48f3aa4ca2009 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5805c998-069a-4da8-8ce9-0fd3503119e5","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 47 as inserted: a store of non-hazardous waste not covered by other rubrics is class 2 for a total storage area from 100 to 2,000 m² and class 1B above 2,000 m²","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-22d6367c346d1230dc2b645c","quote":"47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets non dangereux (dépôt)\nNiet gevaarlijke afvalstoffen (opslagplaats)\nA van 100 tot en met 2000 m A comprise entre 100 et 2000 m 2\nB van meer dan 2000 m B supérieure à 2000 m 1B"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store of non-hazardous waste in the Brussels-Capital Region (for example a contractor's depot for construction and demolition waste), where no other rubric covers the store.","evidenceIds":["e2"]},"action":{"text":"Treats the store as a classified installation of class 2 (100 to 2,000 m²) or class 1B (above 2,000 m²).","evidenceIds":["e2"]},"conditions":[{"text":"Store of non-hazardous waste not covered by other rubrics: sub-rubric A from 100 to 2,000 m² class 2; sub-rubric B above 2,000 m² class 1B.","evidenceIds":["e2"]}],"exceptions":[{"text":"Stores covered by other rubrics are excluded.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"100 m² and 2,000 m² total storage area.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only row 47.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e3"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e3","e4"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 47 (non-hazardous waste stores) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## lk-583680d9-c0ab-4506-bdfe-4987256f825d

- inputSha256: `56abbc3ea9354f74fba92c7e9962fd21da2159947caff0a1d3af49e7ae64d962`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-713ab115f12c47c91e1012c6 (context), brussels-waste-ordinance-2012/p-c4807afbed5de3b76dc71944 (cited), brussels-waste-ordinance-2012/p-6851eea2764721a8d88cc797 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (context), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited), brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-583680d9-c0ab-4506-bdfe-4987256f825d","kind":"obligation","title":"Brussels waste ordinance art. 45: producers, collectors, transporters, dealers and brokers of hazardous waste, waste-treatment operators and persons designated by the Government keep a chronological waste register with at least quantity, nature and origin and, where applicable, destination, collection frequency, transport mode and treatment method, keep the data at least five years and produce supporting documents on request","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"Worden geacht een afvalstoffenregister bij te houden :"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"de producenten van gevaarlijke afvalstoffen;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"de personen die de Regering aanduidt."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"Het register vermeldt in chronologische volgorde minstens de volgende elementen :\n1° de hoeveelheid, aard, oorsprong van die afvalstoffen en de hoeveelheid producten en materialen die verkregen zijn door voorbereiding voor hergebruik, recycling of andere handelingen voor nuttige toepassing, en\n2° voor zover van toepassing, bestemming, inzamelingsfrequentie, wijze van vervoer en geplande methode van verwerking van die afvalstoffen."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De gegevens van het register worden minstens vijf jaar lang bijgehouden."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De bewijsstukken omtrent het beheer van de afvalstoffen worden op verzoek van de bevoegde overheid of van een voorgaande houder overgelegd"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De Regering kan de bij paragraaf 1 tot 4 beoogde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn."},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De Regering bepaalt het model van het register en kan voorzien dat het nog bijkomende informatie dient te bevatten."},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"Het afvalstoffenregister wordt bijgehouden door:\n1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;"},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"Het afvalstoffenregister bevat, in voorkomend geval:\n1. de traceerbaarheidsdocumenten, en"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"ligt ter inzage op de uitbatingszetel"},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd."},{"id":"e14","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"voegt op regelmatige wijze de bewijsdocumenten toe aan het"}],"actor":{"text":"Among others, producers of hazardous waste (for example a contractor whose demolition produces hazardous waste), collectors, transporters, dealers and brokers of hazardous waste, waste-treatment operators and persons designated by the Government.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a waste register recording in chronological order at least the quantity, nature and origin of the waste and the products obtained by recovery, and where applicable destination, collection frequency, mode of transport and planned treatment method.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The Government sets the model of the register and may require more information.","evidenceIds":["e8"]},{"text":"Supporting documents on waste management are produced at the request of the competent authority or of a previous holder.","evidenceIds":["e6"]},{"text":"Under Brudalex art. 1.7 the register holds, where applicable, the traceability documents and the proof of management of non-household waste referred to in art. 23, § 4 of the ordinance; the holder adds the supporting documents regularly; the register is available for inspection at the operating seat and is produced to the supervising authorities on simple request.","evidenceIds":["e10","e11","e14","e12","e13"]}],"exceptions":[{"text":"The Government may extend the register duties to non-household non-hazardous waste. Brudalex art. 1.7, § 1, 1 does so: the holder of non-household waste keeps a waste register for the waste it produces or holds, hazardous or not.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Register data are kept at least five years.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum retention: five years.","evidenceIds":["e5"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Brudalex art. 1.7 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025) was read for the follow-up of 10 December 2026 and is recorded above; no register model was found in it, and the annual waste report of art. 1.8 (due before 15 March from collectors, dealers, brokers and permitted operators) was read but not turned into a claim. § 2 was replaced with effect from 22 May 2021. A Flie site record of waste removals could support the company's own register but must not be presented as the legal register unless its model is checked.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5cdbcf0a-b4f8-4802-8089-467ac925952c

- inputSha256: `be9dc84e80f8066fb5ebb97c04f5d98e603c2ad549f8c39573cf154f6748d55e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cdbcf0a-b4f8-4802-8089-467ac925952c","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 22.1-22.2 as inserted: a store of sludge with a total storage area up to 100 m² is class 1C (22.1) and a store of sludge and/or excavated soil with a total storage area above 100 m² is class 1B (22.2)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store of sludge or excavated soil in the Brussels-Capital Region (for example a contractor's excavated-soil store).","evidenceIds":["e2","e3"]},"action":{"text":"Treats the store as a classified installation of class 1C (sludge, up to 100 m²) or class 1B (sludge and/or excavated soil, above 100 m²).","evidenceIds":["e2","e3"]},"conditions":[{"text":"Rubric 22.1: store of sludge with a total storage area up to 100 m²: class 1C.","evidenceIds":["e2"]},{"text":"Rubric 22.2: store of sludge and/or excavated soil with a total storage area above 100 m²: class 1B.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e4","e5"]}],"quantities":[{"text":"100 m² total storage area.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Row 22.1 names sludge only; a store of excavated soil of 100 m² or less is not named in rubric 22, and this record does not decide its classification. Treatment installations (22.3) are a separate record. Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only the storage rows 22.1-22.2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e4"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e4","e5"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 22.1-22.2 (sludge and excavated-soil stores) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## lk-5f6e1832-311f-4b6f-96d9-50b8e827d823

- inputSha256: `090683db19db0398548d9e7d62fdc62c5ef623bdd86ad589487dbe6c9db7a0ba`
- dependencyDigests: `{"lk-70015619-4f26-4909-8d8f-ab850f25c646": "442c1471934ba5ebe72df9f65cc7f6c01faff53c0405e338acb9c7287e752014", "lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1", "lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb": "fa41fb0bd898f0476e2d2b2a109d8a4796508f0b6af5bd20433c0c6c2c24ea49"}`
- passages: brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f6e1832-311f-4b6f-96d9-50b8e827d823","kind":"obligation","title":"Brudalex art. 4.8.3 §§ 1-4 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): an applicant for an environmental permit (or its renewal) for a fixed crusher under art. 4.8.2 § 1, or for a registration under art. 4.8.2 § 2, adds to the application the additional form made available by Bruxelles Environnement, whose minimum content is set in annex 20; an applicant for a permit or registration for crushing activities of recycled aggregates meets art. 3.1.3, while art. 3.1.4 §§ 1 and 2 do not apply","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"Art. 4.8.3. [1 Toelatingsaanvraag\n§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.\n§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.\n§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Applicant for an environmental permit or its renewal for a fixed crusher (art. 4.8.2 § 1), or for a registration of a mobile or out-of-region crusher (art. 4.8.2 § 2).","evidenceIds":["e1"]},"action":{"text":"Adds Bruxelles Environnement's additional form (minimum content in annex 20) to the application and meets the conditions of art. 3.1.3.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The application concerns crushing activities of recycled aggregates under art. 4.8.2.","evidenceIds":["e1","e2"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e3","e5","e6","e7"]}],"exceptions":[{"text":"Art. 3.1.4 §§ 1 and 2 do not apply to these applicants.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","The form itself is guidance material of Bruxelles Environnement and is not archived; annex 20 (minimum content) is not in the archived copy, so its content is unknown. Art. 3.1.3 (same source, passage p-ffd2d005368bc30435023c4a, read, not quoted) sets the applicant conditions, transporters excepted: a legal person is incorporated under the law of an EEA member state, is entered in the Crossroads Bank for Enterprises or the trade or professional register of its country of establishment, and counts among its directors, managers, persons who can bind the company or persons responsible for waste management only persons not deprived of their civil or political rights and not finally convicted in the last ten years of an offence that by its nature affects their professional integrity; a natural person is an EEA national, is so registered, is not deprived of civil or political rights and has no such conviction in the last ten years. Art. 3.1.4 §§ 1-2 were not restated.","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.3 §§ 1-4 (application content and applicant conditions).","LR5 improvement 2026-12-16: the blind Opus final review run-lr5-opus-w20-g5-fb (f1, MAJOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","LR5 improvement 2026-12-16: the art. 3.1.3 summary in the limitations was incomplete (g5-fa f1, MINOR, and the MINOR part of g5-fb f1); it now lists all conditions of the archived article.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4.8.3 §§ 1-4 (application form and applicant conditions)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e3","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."},{"type":"DEPENDS_ON","target":"lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb","evidenceIds":["e1"],"note":"§ 1 applies to the permit application for a fixed crusher under art. 4.8.2 § 1 (target record)."},{"type":"DEPENDS_ON","target":"lk-70015619-4f26-4909-8d8f-ab850f25c646","evidenceIds":["e1"],"note":"§ 2 applies to the registration application under art. 4.8.2 § 2 (target record)."}]}
```

## lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a

- inputSha256: `3bb300c323255b4623590df43522f76d2b35a1e7770ecd4a9eca3a6fc574ddae`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08fd3f6067e56df769ad8ca4 (context), brussels-brudalex-2016/p-2a3d5502e353c6a8e3f4d0b6 (cited), brussels-brudalex-2016/p-d053e19d5764c719369389d9 (cited), brussels-brudalex-2016/p-e50e30cbadc796f4e7707316 (cited), brussels-brudalex-2016/p-0aedfed1d7dd2a6349244ca2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a","kind":"obligation","title":"Brudalex arts. 2.4.3, 2.4.4 and 2.4.5 § 1 (waste batteries): every holder of waste portable batteries and accumulators hands them to a collector licensed for hazardous waste or brings them to a collection point set up by the producers or the municipal waste bodies; every holder of waste industrial or automotive batteries hands them to a licensed hazardous-waste collector or a producer's collection point; batteries are treated in a licensed treatment installation, may not be disposed of without prior treatment aimed at recycling, and removing the acid from lead-acid batteries outside a licensed installation is prohibited","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-2a3d5502e353c6a8e3f4d0b6","quote":"Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"Art. 2.4.5. § 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie. Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan. Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's."}],"actor":{"text":"Every holder of waste portable, industrial or automotive batteries and accumulators in the Brussels-Capital Region, including a construction company with spent tool, machine or vehicle batteries.","evidenceIds":["e1","e2"]},"action":{"text":"Hands waste batteries to a collector licensed for hazardous waste or brings them to a collection point set up by the producer (for portable batteries also those of the municipal waste bodies); does not remove acid from lead-acid batteries outside a licensed treatment installation.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Batteries are treated in a licensed treatment installation and may not be disposed of without prior treatment with a view to full or partial recycling.","evidenceIds":["e4"]}],"exceptions":[{"text":"The producer must take back waste industrial batteries offered to it by consumers, whatever their chemistry or origin; this is an alternative route for the holder.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Arts. 2.4.3-2.4.5 are shown without amendment markers. Since 18 February 2024 the EU Batteries Regulation (EU) 2023/1542 applies progressively and may have displaced parts of these rules; that was not checked. Whether this text is in force on 9 December 2026 was not verified.","Producer and retailer take-back duties in the same articles are left out; the definitions of portable, industrial and automotive batteries are in art. 2.4.2 (passage p-08fd3f6067e56df769ad8ca4).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4

- inputSha256: `8f23c50f4e103dcdca2085c4c22f843cc2630f2289159d7243f9f0f4f4ec872a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4","kind":"obligation","title":"Brudalex art. 1.6 (traceability on transfer, version of 23 June 2022): every handover of waste is proved by a traceability document signed by the person accepting the waste; a waste holder may deliver to an accessory collection facility of art. 3.5.15, 1° without a document, and for non-hazardous non-household waste collected at the first producer (and deliveries to a 3.5.15, 3° facility and category 3 catering waste) a document may be given to the holder at least yearly; a producer that produces waste in its professional activity at a third party's installation or site, and takes responsibility for removing it, gives a traceability document to the owner and/or manager of that installation or site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:\n1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;\n2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;\n3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"Person accepting waste in the Brussels-Capital Region; and a producer of waste in its professional activity at a third party's installation or site, such as a contractor working on a client's building site.","evidenceIds":["e1","e4"]},"action":{"text":"Proves each handover of waste with a traceability document signed by the accepting person; the contractor-producer who takes responsibility for removing the waste gives a traceability document to the owner and/or manager of the installation or site where the waste is produced.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The § 4 duty applies only if the producer takes responsibility for removing the waste.","evidenceIds":["e4"]}],"exceptions":[{"text":"Delivery by the waste holder to a facility of art. 3.5.15, 1° (accessory collection of waste from several operating sites of the same person) needs no traceability document.","evidenceIds":["e2"]},{"text":"A traceability document delivered to the waste holder at least once a year suffices for non-hazardous non-household waste collected at the first waste producer (except animal by-products under Regulation 1069/2009), for deliveries to a facility of art. 3.5.15, 3°, and for category 3 kitchen and catering waste collected at the first producer.","evidenceIds":["e3"]}],"timing":[{"text":"§§ 2 and 3 in the wording introduced by the decree of 23 June 2022, in force on 8 August 2022; under § 3 the document is delivered at least yearly.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 1.6 as shown, §§ 2-3 replaced in 2022. Later amendments up to 9 December 2026 were not verified.","The contents of the document are in art. 1.4 (separate proposition). Art. 1.5 (document accompanying the transport; no document needed, among other cases, when a person who does not operate a collection or treatment facility carries its own waste of not more than 500 kg to such a facility, or to an art. 3.5.15 facility) and art. 1.7 (waste register, kept among others by the holder of non-household waste and containing the traceability documents) are in the same archived source; they were read for the second opinion but are not quoted here and have no proposition yet.","Whether the main contractor, a subcontractor or the client is the 'producer' who takes responsibility for removal depends on the contracts; this proposition does not decide it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-70015619-4f26-4909-8d8f-ab850f25c646

- inputSha256: `442c1471934ba5ebe72df9f65cc7f6c01faff53c0405e338acb9c7287e752014`
- dependencyDigests: `{"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1"}`
- passages: brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (cited), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70015619-4f26-4909-8d8f-ab850f25c646","kind":"obligation","title":"Brudalex art. 4.8.2 § 2 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): within the scope of chapter 8 on recycled aggregates (art. 4.8.1 §§ 1, 5 and 6, including aggregates for use in or on the soil under chapter 9), a natural or legal person who operates a mobile crusher on a building and demolition site in the Brussels-Capital Region, or a mobile or fixed crusher outside the Region and wants end-of-waste status for recycled aggregates used in the Region, registers under the conditions of the environmental-permits ordinance and of art. 4.8.3","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-4af54cb81c573440ef962d58","quote":"§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:\n1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;\n2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"A natural or legal person operating a mobile crusher on a building and demolition site in Brussels (for example a demolition contractor), or operating a mobile or fixed crusher outside Brussels and seeking end-of-waste status for recycled aggregates used in Brussels.","evidenceIds":["e1"]},"action":{"text":"Registers under the conditions of the environmental-permits ordinance and of art. 4.8.3.","evidenceIds":["e1"]},"conditions":[{"text":"Case 1: mobile crusher operated on a building and demolition site in the Brussels-Capital Region. Case 2: mobile or fixed crusher operated outside the Region, where the operator wants end-of-waste status for recycled aggregates for use in the Region.","evidenceIds":["e1"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","The registration conditions of the environmental-permits ordinance of 5 June 1997 are not archived. Art. 4.8.4 (future law from 13 August 2027, recorded in lk-41befcf4-e1af-4d46-a39e-77d89d33971a) adds that a mobile crusher on a building or demolition site processes only rubble from that site. The application requirements of art. 4.8.3 are separate records (lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5).","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.2 § 2.","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.2 § 2 (registration of mobile and out-of-region crushers)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."}]}
```

## lk-754a0b54-e2a8-4450-bff9-291567095365

- inputSha256: `bcd15ef0bd57a518c5b4e1fe4bb580b2c93cf806dc7fbec28f4b37ac04e267eb`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (cited), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-754a0b54-e2a8-4450-bff9-291567095365","kind":"obligation","title":"Brudalex art. 4.9.5 (in force from 1 August 2025): without prejudice to art. 4.9.4, soil is used in or on the soil only if it has at most 5% by mass stones or stony foreign matter, of a grain size of at most 50 mm, at most 1% by mass and volume other foreign matter, no hazardous waste and no invasive species; recycled aggregates only if other waste is at most 1% by mass and volume, the layer thickness is strictly necessary for the construction project, the grain size is below 4 mm on a parcel in the residential vulnerability class (except specific applications in the code of good practice), and not on a 'special zone' parcel; soils or aggregates not used under a construction must also keep at least 2% organic matter in a root zone, the soil's infiltration potential, avoid erosion and preserve the original biodiversity","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;\n2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;\n3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n4. ze bevatten geen gevaarlijke afvalstoffen;\n5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;\n2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;\n3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"woonzone\" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;\n4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"bijzondere zone\" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 4. Leefmilieu Brussel kan de technische details voor deze voorwaarden bepalen via een code van goede praktijken.]1"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7b1bebdb0842629d66cd451d","quote":"Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1"}],"actor":{"text":"Whoever uses excavated soil or recycled aggregates in or on the soil in the Brussels-Capital Region (earthworks contractor, client).","evidenceIds":["e1","e2"]},"action":{"text":"Uses soil or recycled aggregates in or on the soil only under the cumulative quality and use conditions of §§ 1-3, in addition to art. 4.9.4.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Soil: stones or stony foreign matter at most 5% by mass, with a grain size not above 50 mm; foreign matter other than stony materials at most 1% by mass and volume; no hazardous waste; no invasive animal or plant species.","evidenceIds":["e1"]},{"text":"Recycled aggregates: other waste at most 1% by mass and volume; layer thickness strictly necessary for the construction project; grain size below 4 mm on a parcel in the residential vulnerability class, except specific applications in the code of good practice; not on a parcel in the 'special zone' class.","evidenceIds":["e2"]},{"text":"Not under a construction: at least 2% organic matter in a root zone, infiltration potential preserved, erosion avoided, original soil and site biodiversity preserved.","evidenceIds":["e3"]},{"text":"Bruxelles Environnement may set the technical details of these conditions in a code of good practice.","evidenceIds":["e4"]},{"text":"Art. 4.9.4: soils or aggregates with contaminant concentrations at or below the remediation standards of the soil ordinance can be used in or on the soil or in another (bound) material.","evidenceIds":["e6"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e5"]}],"quantities":[{"text":"5% stones or stony foreign matter, 50 mm, 1% other foreign matter (soil); 1% other waste and < 4 mm in residential zones (aggregates); 2% organic matter in the root zone.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Art. 4.9.5 § 1 counts 'stones or stony foreign matter' (5%), which is wider than the 25% limit on stony foreign matter in the definition of 'soil' in art. 4.9.1 § 1, 1° (separate proposition): the text of § 1 also names stones as such.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3

- inputSha256: `b9bd860b71e4b8caadab0ca533fe3fc99c023fca0615ba32825baf098aa3520e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7dd31382994bb1b5a799163f (context), brussels-brudalex-2016/p-9ce88e7f7a492fa2aa7e3b95 (cited), brussels-brudalex-2016/p-4a925b773632311443dfadba (cited), brussels-brudalex-2016/p-5a1911a582d60d5db9e05b73 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3","kind":"definition","title":"Brudalex art. 5.3 § 1 (2016 amendment of the Brussels risk-activity list of 17 December 2009), rubric 45.3 as inserted: stores of liquid hazardous waste other than those of rubric 45.2 (flammable, flash point up to 21 °C) are considered risk activities only if above 2,000 litres and if the substances are classified under the CLP Regulation as presenting a health hazard other than corrosive and irritant, or an environmental hazard other than to the ozone layer","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten\n§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke afvalstoffen van meer dan 2000 liter en als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag*"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2\nB van meer dan 5.000 l"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store of liquid hazardous waste in the Brussels-Capital Region (for example used solvents or oils kept at a contractor's depot), and the holder of the land where it is run.","evidenceIds":["e2","e3"]},"action":{"text":"Treats the store as a risk activity only where both the 2,000-litre volume and the CLP hazard condition are met.","evidenceIds":["e3"]},"conditions":[{"text":"Store of liquid hazardous waste not covered by rubric 45.2; the row lists capacity sub-rubrics A (100 to 5,000 l, class 2) and B (above 5,000 l, class 1B).","evidenceIds":["e2","e4"]},{"text":"Risk activity only above 2,000 litres and if the substances are CLP-classified as a health hazard other than corrosive and irritant, or an environmental hazard other than to the ozone layer.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"More than 2,000 litres.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.3 is an amending provision of the decree of 17 December 2009 listing risk activities under the Brussels soil ordinance; this record states the row as inserted in 2016. The consolidated risk-activity list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list.","The asterisk after 'ozonlaag' refers to a footnote of the list that is not in the archived passage; the CLP Regulation was not read. Rubric 45.2 (flammable liquid hazardous waste) has its own limitation in the same table and is not covered here.","The consequences of a risk activity under the Brussels soil ordinance of 5 March 2009 (soil investigations at start, end or transfer) and the classification consequences under the environmental-permits ordinance are not read here.","LR5 improvement 2026-12-16: split from lk-0a5376fc-9b02-4ee0-884a-451e652c02c2 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined four independently amendable rows of the risk-activity list (rubrics 22, 45.3, 47 and 51); the MINOR CURRENCY finding is handled by keeping the list currency UNKNOWN (legalValidity.applicationUntil) and phrasing the title as the row inserted by art. 5.3. This record holds only the rubric 45.3 row.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e5"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e5","e6"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.3 only amended the Brussels Government decree of 17 December 2009 listing risk activities (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a5376fc-9b02-4ee0-884a-451e652c02c2","evidenceIds":["e1","e3"],"note":"Atomic successor: rubric 45.3 row of the risk-activity list as inserted by Brudalex art. 5.3 § 1."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-9579f9329d1047f194dfcd99 (context by lk-51093f40-687c-4f16-88f8-18d92426e728, lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c)

```text
Art. 4.9.23. [1 Registratie van rechtswege
De grondbeheerorganisaties die in het bezit zijn van een registratie of een gelijkwaardige titel verstrekt in een ander Gewest worden van rechtswege geregistreerd indien ze de voorwaarden van het besluit respecteren.
De grondbeheerorganisaties die van rechtswege geregistreerd willen worden, melden dit aan Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
TITEL V. - Wijzigings-, opheffings-, overgangs- en slotbepalingen
HOOFDSTUK 1. - Wijzigingsbepalingen
```

### brussels-brudalex-2016 p-fa382d4d313919620bff90c8 (cited by lk-51093f40-687c-4f16-88f8-18d92426e728, lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c)

```text
Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen
§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag)
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
28.1 Werf voor:
- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;
- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;
met inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :
- de in-situ afvalverwijderingsinrichting,
- de opslagplaats voor springstoffen,
- saneringswerven Chantier de :
- construction, transformation ou démolition de bâtiments hors voirie ou d'ouvrages d'art mettant en oeuvre des installations ayant une force motrice totale de plus de 50 kW ;
- transformation ou démolition d'une surface brute de plus de 500 m d'un bâtiment, d'un ouvrage d'art ou d'une conduite, dont le permis d'urbanisme autorisant la construction a été délivré avant le 1er octobre 1998 ;
y compris les installations reprises à d'autres rubriques à l'exception de :
- l'élimination de déchets in-situ,
```

### brussels-brudalex-2016 p-895a0d6ef656bb76996426f5 (cited by lk-51093f40-687c-4f16-88f8-18d92426e728, lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c)

```text
- dépôt d'explosifs,
- chantiers d'assainissement
- 3 Chantiers/Werven
28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/Tanken (schoonmaak)
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
A van 10 tot en met 1000 t/jaar A de 10 à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
44 Inrichtingen voor het sorteren en/of voor het voorbereiden met het oog op hergebruik van afvalstoffen met een capaciteit: Installations de tri et/ou de préparation en vue du réemploi des déchets d'une capacité : Déchets
(Centre de tri/
Réemploi)
Afvalstoffen (Sorteercentrum/
Hergebruik)
A tot en met 10 t/jaar A inférieure ou égale à 10 t/an 3
B van meer dan 10 tot en met 1000 t/jaar B supérieure à 10 et jusqu'à 1000 t/an 2
C van meer dan 1000 tot en met 100.000 t/jaar C supérieure à 1000 et jusqu'à 100.000 t/an 1B
```

### brussels-brudalex-2016 p-22d6367c346d1230dc2b645c (cited by lk-51093f40-687c-4f16-88f8-18d92426e728, lk-5805c998-069a-4da8-8ce9-0fd3503119e5)

```text
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
A van 1 tot en met 5 m A comprise entre 1 et 5 m 2
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag)
A van 50 tot en met 500 l A comprise entre 50 et 500 l 2
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides non repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag)
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
45.4 Opslagplaatsen voor afgedankte elektrische en elektronische apparatuur met een voor opslag bestemde totale oppervlakte Dépôts de déchets d'équipements électriques et électroniques d'une superficie totale destinée au stockage : DEEE (dépôt)
AEEA (opslag)
A - van 5 tot en met 25 m A - entre 5 et 25 m ; 3
B van meer dan 25 m B supérieure à 25 m 1B
46 Inrichtingen of uitrusting voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking)
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats)
A van 100 tot en met 2000 m A comprise entre 100 et 2000 m 2
B van meer dan 2000 m B supérieure à 2000 m 1B
48 Inrichtingen of uitrustingen voor de mechanische verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder rubriek 44 vallen, met een totale drijfkracht: Installations ou équipements pour le traitement mécanique de déchets non dangereux, à l'exception des installations reprises à la rubrique 44, dont la force motrice totale est : Déchets non dangereux (traitement mécanique)
```

### brussels-brudalex-2016 p-d8133f9b5bb48f3aa4ca2009 (context by lk-5805c998-069a-4da8-8ce9-0fd3503119e5)

```text
Niet gevaarlijke afvalstoffen (mechanische verwerking)
A van 2 tot en met 20 kW A comprise entre 2 et 20 kW 2
B van meer dan 20 kW B supérieure à 20 kW 1B
49 Inrichtingen of uitrustingen voor de verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen, met een capaciteit van : Installations ou équipements pour le traitement de déchets non dangereux, à l'exception des installations reprises à d'autres rubriques, d'une capacité Déchets non dangereux (traitement)
Niet gevaarlijke afvalstoffen (verwerking)
A. 0 tot 100 t/jaar A de 0 à 100 t/an 2
B. van meer dan 100 t/jaar B supérieure à 100 t/an 1B
50 Verbrandingsinrichtingen van niet gevaarlijke afvalstoffen met een capaciteit kleiner dan of gelijk aan 12 t/dag Installations d'incinération de déchets non dangereux d'une capacité inférieure ou égale à 12 t/jour 1B Déchets non dangereux (incinération)
Niet gevaarlijke afvalstoffen (verbranding)
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van de inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installations de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises aux rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen (inzameling)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;
- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception des déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux ;
- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
(bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen :
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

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
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-5805c998-069a-4da8-8ce9-0fd3503119e5, lk-5cdbcf0a-b4f8-4802-8089-467ac925952c, lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-waste-ordinance-2012 p-713ab115f12c47c91e1012c6 (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 44.§ 1. Het Gewest zendt de belastingplichtigen jaarlijks een aangifteformulier voor de belastingen bedoeld in de artikelen 40 en 41, waarvan het model door de Regering vastgesteld wordt.
De belastingplichtigen die op 1 juli van het jaar volgend op het belastingjaar nog geen aangifteformulier hebben ontvangen, dienen er zelf een aan te vragen.
De aangifte moet opgestuurd worden naar of bezorgd worden aan de zetel van [3 Leefmilieu Brussel]3. Ze bevat alle elementen die nodig zijn voor de controle van de inning van de verschuldigde belasting tijdens de betrokken periode.
§ 2. [4 Titels 1 tot 4 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure zijn van toepassing op de belastingen bedoeld in de artikelen 40 en 41 van de ordonnantie van 14 juni 2012 betreffende afvalstoffen.
In afwijking van het eerste lid van deze paragraaf, zijn de artikelen 6, 7, en 8 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure niet van toepassing op de belastingen bedoeld in de artikelen 40 en 41 van de ordonnantie van 14 juni 2012 betreffende afvalstoffen.]4
----------
(1)<ORD 2012-12-21/59, art. 66, 002; Inwerkingtreding : 01-01-2013. Zie art. 71>
(2)<ORD 2015-12-18/37, art. 14, 005; Inwerkingtreding : 01-01-2015>
(3)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(4)<ORD 2022-11-17/05, art. 2, 009; Inwerkingtreding : 01-01-2023>
HOOFDSTUK 9. - Toezicht en sancties
Afdeling 1. - Register en traceerbaarheidsdocument
```

### brussels-waste-ordinance-2012 p-c4807afbed5de3b76dc71944 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 45.§ 1. Worden geacht een afvalstoffenregister bij te houden :
1° de personen die afvalverwerkingsactiviteiten verrichten;
2° de producenten van gevaarlijke afvalstoffen;
3° de inzamelaars van gevaarlijke afvalstoffen;
4° de vervoerders van gevaarlijke afvalstoffen;
5° de handelaars in gevaarlijke afvalstoffen;
6° de makelaars in gevaarlijke afvalstoffen;
7° de personen die de Regering aanduidt.
§ 2. [2 Het register vermeldt in chronologische volgorde minstens de volgende elementen :
1° de hoeveelheid, aard, oorsprong van die afvalstoffen en de hoeveelheid producten en materialen die verkregen zijn door voorbereiding voor hergebruik, recycling of andere handelingen voor nuttige toepassing, en
2° voor zover van toepassing, bestemming, inzamelingsfrequentie, wijze van vervoer en geplande methode van verwerking van die afvalstoffen.]2
De Regering bepaalt het model van het register en kan voorzien dat het nog bijkomende informatie dient te bevatten.
§ 3. De gegevens van het register worden minstens vijf jaar lang bijgehouden.
De bewijsstukken omtrent het beheer van de afvalstoffen worden op verzoek van de bevoegde overheid of van een voorgaande houder overgelegd [2 via de krachtens paragraaf 6 op te zetten elektronische registers waar passend,]2.
§ 4. De Regering kan de modaliteiten en de regelmaat van de bezorging van alle of een deel van de gegevens van het register aan [1 Leefmilieu Brussel]1 bepalen.
§ 5. De Regering kan de bij paragraaf 1 tot 4 beoogde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
[2 § 6. De Regering zet een elektronisch register of gecoördineerde registers op om de gegevens over de in paragraaf 2 bedoelde gevaarlijke afvalstoffen te registreren, voor het Brussels Hoofdstedelijk Gewest. De Regering kan dergelijke registers voor andere afvalstromen opzetten, met name die afvalstromen waarvoor doelstellingen in de wetgevingshandelingen van de Unie zijn vastgesteld. De Regering maakt gebruik van de gegevens over afval die worden gerapporteerd door de industriële exploitanten in het Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen, dat is ingesteld bij Verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(2)<ORD 2021-05-06/01, art. 25, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-6851eea2764721a8d88cc797 (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 46.§ 1. Een traceerbaarheidsdocument moet afgeleverd worden bij overdracht en ontvangst van gevaarlijke afvalstoffen en dient hen te vergezellen tijdens hun vervoer. Dit traceerbaarheidsdocument bevat de toepasselijke gegevens die voorgeschreven worden in bijlage I B van Verordening (EG) nr. 1013/2006.
De Regering kan met name de bijkomende gegevens bepalen die het traceerbaarheidsdocument daarnaast dient te bevatten, alsook zijn model, zijn bewaartermijn, de gevallen waarin het aan [1 Leefmilieu Brussel]1 moet worden overgedragen en de overdrachtmodaliteiten.
§ 2. De Regering kan de in paragraaf 1 bedoelde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
Afdeling 2. - Opsporing en vaststelling van de misdrijven
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d, lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d, lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (cited by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (cited by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
Art. 4.8.3. [1 Toelatingsaanvraag
§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit.
§ 4. De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing.
§ 5. De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Productie van gerecycleerde granulaten]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (context by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
Art. 4.8.4.TOEKOMSTIG_RECHT.
[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:
1. de correcte positie van de installatie;
2. de activiteitsstatus van de installatie;
3. de productieperiode.
§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen.
§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf.
§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.
Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.
§ 5. Het puin bevat de volgende stoffen en materialen niet:
1. teerhoudend asfalt;
2. roofing;
3. spoorwegballast;
4. vlieg- en bodemassen, slakken.
Het puin is niet:
1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;
2. afkomstig van een site waar een brand heeft plaatsgevonden;
3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;
4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.
De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem.
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-08fd3f6067e56df769ad8ca4 (context by lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a)

```text
Art. 2.4.2. § 1. In deze afdeling zijn de volgende definities van toepassing:
1° "knoopcel": elke kleine ronde draagbare batterij of accu met een diameter die groter is dan de hoogte en die wordt gebruikt voor speciale doeleinden zoals gehoorapparaten, horloges, kleine draagbare apparatuur of als back-upstroomvoorziening;
2° "draagbare batterij of accu": elke batterij, knoopcel, batterijpak of accu die/dat:
a) afgedicht is, en
b) met de hand kan worden gedragen, en
c) geen industriële batterij of accu, noch een autobatterij of -accu is;
3° "autobatterij of -accu": elke batterij of accu gebruikt voor het starten, de verlichting of het ontstekingsvermogen van een voertuig;
4° "industriële batterij of -accu": elke batterij of accu die uitsluitend voor gebruik voor industriële of professionele doeleinden is ontworpen of in elk type elektrisch voertuig wordt gebruikt;
5° "batterijpak" elke set batterijen of accu's die onderling verbonden zijn en/of van een buitenverpakking voorzien zijn, die één volledige eenheid vormt en niet is bedoeld om door de eindgebruiker te worden opgedeeld of geopend;
6° "inzamelingspercentage": het percentage dat wordt verkregen door het gewicht van de tijdens één kalenderjaar ingezamelde afgedankte draagbare batterijen en accu's te delen door het gemiddelde gewicht van draagbare batterijen en accu's die producenten hetzij rechtstreeks verkopen aan de consument, hetzij leveren aan derde partijen om ze te verkopen aan de consument, gedurende dat kalenderjaar en de voorafgaande twee kalenderjaren.
§ 2. Voor de batterijen en accu's die in nieuwe EEA's of voertuigen geïntegreerd zijn, is de producent van deze EEA's of voertuigen de producent.
§ 3. In afwijking van artikel 2.1.1 van deze titel is het stelsel van de uitgebreide producentenverantwoordelijkheid niet van toepassing op:
1° batterijen en accu's in apparatuur die wordt aangewend in samenhang met de bescherming van wezenlijke belangen in verband met de veiligheid van België, wapens, munitie en oorlogsmateriaal, met uitzondering van producten die niet voor specifieke militaire doeleinden zijn bestemd;
2° apparatuur die bestemd is om in de ruimte gelanceerd te worden.
Onderafdeling 2. - Terugnameplicht
```

### brussels-brudalex-2016 p-2a3d5502e353c6a8e3f4d0b6 (cited by lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a)

```text
Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen.
Het inzamelnetwerk moet zo opgevat zijn dat de inzamelpunten, rekening houdend met de bevolkingsdichtheid, dichtbijgelegen en goed bereikbaar zijn.
De kleinhandelaar moet kosteloos alle afgedankte draagbare batterijen en accu's, afkomstig van de producten die hij in de handel aanbiedt, van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De producent moet op eigen kosten regelmatig alle afgedankte draagbare batterijen en accu's inzamelen die bij de kleinhandelaars, distributeurs, publiekrechtelijke rechtspersonen en andere inzamelpunten teruggenomen worden, ten einde die afvalstoffen op zijn kosten te laten verwerken in een daartoe vergunde inrichting. In dat geval mogen de inzamelaars geen verwerkingskosten factureren aan de eindgebruikers.
Daarenboven is de producent gehouden tot terugname van alle afgedankte draagbare batterijen en accu's afkomstig van de installaties voor de ontmanteling en de depollutie van afgedankte elektrische of elektronische apparatuur, en van afgedankte voertuigen.
```

### brussels-brudalex-2016 p-d053e19d5764c719369389d9 (cited by lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a)

```text
Art. 2.4.4. De producent zorgt ervoor dat alle afgedankte industriële of autobatterijen of -accu's gescheiden van de andere afvalstromen kunnen worden ingezameld, ongeacht hun chemische samenstelling en herkomst.
Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht.
De kleinhandelaar moet alle afgedankte industriële of autobatterijen of -accu's, afkomstig van de producten die hij op de markt aanbiedt, kosteloos van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen. Kleinhandelaars die zorgen voor het onderhoud, de herstelling en de vervanging van autobatterijen en -accu's, moeten alle autobatterijen en -accu's die hen door de consumenten worden gebracht, kosteloos terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De distributeur moet op eigen kosten, regelmatig en ter plaatse bij de kleinhandelaars alle, overeenkomstig de vorige leden ontvangen afgedankte industriële of autobatterijen en -accu's, terugnemen en aan de producent overmaken.
De producent moet op eigen kosten regelmatig alle afgedankte industriële of autobatterijen en -accu's die bij de in de vorige leden bedoelde distributeurs of eventueel kleinhandelaars worden teruggenomen, ongeacht hun chemische samenstelling en oorsprong, inzamelen om ze in een hiertoe vergunde inrichting te laten verwerken.
Daarenboven dient de producent alle afgedankte industriële of autobatterijen en -accu's afkomstig van de installaties voor de ontmanteling en depollutie van afgedankte elektrische of elektronische apparatuur en afgedankte voertuigen terug te nemen.
De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen.
Overeenkomstig artikel 2.2.3 § 4 kan er, voor wat betreft autobatterijen, van de afgifteplicht van de distributeurs en de kleinhandelaars bedoeld in leden 3 en 4 van dit artikel worden afgeweken in een milieuovereenkomst.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-e50e30cbadc796f4e7707316 (cited by lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a)

```text
Art. 2.4.5. § 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie. Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan. Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's.
§ 2. De verwerking houdt minimaal het verwijderen van alle vloeistoffen en zuren in.
§ 3. De verwerking en de opslag, met inbegrip van tijdelijke opslag, in verwerkingsinstallaties vinden plaats op locaties met ondoorlaatbare oppervlakken en passende weerbestendige afdekkingen of in hiertoe geschikte containers.
Onderafdeling 4. - Financiering
```

### brussels-brudalex-2016 p-0aedfed1d7dd2a6349244ca2 (context by lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a)

```text
Art. 2.4.6. § 1. De producenten van batterijen en accu's zijn verantwoordelijk voor de financiering van de inzameling, de verwerking en de recyclage van de afvalstoffen van alle batterijen en van alle accu's, ongeacht wanneer die in de handel werden gebracht.
Zij dragen ook de kosten van de voorlichtingscampagnes ten behoeve van de consumenten die handelen over de preventie, de inzameling, de verwerking en de recyclage van de afgedankte batterijen en accu's.
§ 2. De producenten en de gebruikers van industriële en autobatterijen en -accu's mogen overeenkomsten sluiten waarin andere dan de in lid 1 bedoelde financieringsregelingen worden gestipuleerd.
Onderafdeling 5. - Doelstellingen
```

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (cited by lk-754a0b54-e2a8-4450-bff9-291567095365)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8400a532ee589c8ceca2d5a8 (cited by lk-754a0b54-e2a8-4450-bff9-291567095365)

```text
Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;
2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;
3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;
4. ze bevatten geen gevaarlijke afvalstoffen;
5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten.
§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;
2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;
3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "woonzone" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;
4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "bijzondere zone" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen.
§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:
1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;
2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;
3. het vermijden van erosie;
4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken.
§ 4. Leefmilieu Brussel kan de technische details voor deze voorwaarden bepalen via een code van goede praktijken.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 3. [1 - Gebruik van gronden op een zelfde perceel of een werkzone]1
```

### brussels-brudalex-2016 p-63972c5e61480dc55a17f533 (context by lk-754a0b54-e2a8-4450-bff9-291567095365)

```text
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (context by lk-754a0b54-e2a8-4450-bff9-291567095365)

```text
Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.
Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel.
§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.
Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Algemeen gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7dd31382994bb1b5a799163f (context by lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/
Mot-clé
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
§ 3. De rubrieken n° 80 en nr. 81 in de bijlage I bij het besluit van 20 mei 1999 van de Brusselse Hoofdstedelijke Regering tot verplichting van het inwinnen van het advies van de Brusselse Hoofdstedelijke Dienst voor Brandweer en Dringende Medische Hulp voor bepaalde ingedeelde inrichtingen worden geschrapt.
```

### brussels-brudalex-2016 p-9ce88e7f7a492fa2aa7e3b95 (cited by lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten
§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage sur le site est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag) Worden niet als risicoactiveiten beschouwd : de opslagplaatsen voor en de verwerking van slib en/of uitgegraven grond die de interventienormen niet overschrijden Ne sont pas considérées comme activité à risque : les dépôts de et le traitement de boues et/ou de terres excavées ne dépassant pas les normes d'intervention
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage sur le site est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 à 1000 t/an 1B
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/
Tanken (schoonmaak) Zijn risicoactiviteiten als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont des activités à risque si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
41.2 Biomethaniseercentra Centres de biométhanisation 1B Compostage/
Biométhanisation
Composteren/
Biomethaniseren Worden niet als risicoactiveiten beschouwd : de biomethaniseercentra die enkel afvalstoffen of producten van plantaardige oorsprong verwerken Ne sont pas considérées comme activité à risque : les centres de biométhanisation ne traitant que des déchets ou des produits d'origine végétale
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke ontvlambare afvalstoffen als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides inflammables si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides à l'exception du dépôt repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke afvalstoffen van meer dan 2000 liter en als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides de plus de 2000 litres et si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
```

### brussels-brudalex-2016 p-4a925b773632311443dfadba (cited by lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
46 Inrichtingen of uitrustingen voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van de inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking) Worden niet als risicoactiviteiten beschouwd: apparaten voor de distillatie van gebruikte solventen met een totale capaciteit lager dan 250 liter en enkel bestemd voor de behandeling van solventen afkomstig van de inrichting. Ne sont pas considérées comme des activités à risque : appareils de distillation de solvants usagés d'une capacité totale inférieure à 250 litres et destinés exclusivement au traitement des solvants provenant de l'établissement
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats) Worden niet als risicoactiviteiten beschouwd : de opslagplaatsen van niet gevaarlijke inerte afvalstoffen Ne sont pas considérés comme des activités à risque : les dépôts de déchets non dangereux inertes
B van meer dan 2000 m B supérieure à 2000 m 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception de déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux;- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
Erts (bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installation de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises sous rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen
(inzameling) Worden niet als risicoactiviteiten beschouwd: de inzamelinrichting uitsluitend bestemd voor niet gevaarlijke afvalstoffen, huishoudelijke afvalstoffen of afgedankte elektrische en elektronische apparatuur Ne sont pas considérées comme activité à risque : les installations de collecte destinées exclusivement aux déchets non dangereux, déchets ménagers ou déchets d'équipements électriques et électroniques
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
§ 3. De rubrieken nr. 80 en nr. 81 in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden geschrapt.
HOOFDSTUK 2. - Opheffingsbepalingen
Afdeling 1. - Gedeeltelijke opheffing
```

### brussels-brudalex-2016 p-5a1911a582d60d5db9e05b73 (context by lk-8a1e49a3-6c82-440d-b25e-ca329d6056c3)

```text
Art. 5.4. De artikelen 15 en 16 van het besluit van 21 november 2002 van de Brusselse Hoofdstedelijke Regering betreffende de verbranding van afval worden opgeheven bij het van kracht worden van huidig besluit.
Afdeling 2. - Volledige opheffing
```

