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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 }
]
```

## lk-074fa834-efef-4f51-ada5-749c9b279c7e

- inputSha256: `7e1171b3aca1b1c5a31057e0a2e46fdc8e9ea80d9ab6f3e61f6c672515e655f3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (context), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-dcc034b5d162d9f38fb70cb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-074fa834-efef-4f51-ada5-749c9b279c7e","kind":"exception","title":"Permit-free acts decree art. 13.2, first paragraph (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed for the complete demolition of free-standing structures or constructions if all four requirements are met: they are not small elements that matter for the living environment or local identity or have a folkloric, historical or aesthetic value (fountains, wayside chapels, enclosure walls, bake houses, ice cellars and the like); not buildings or constructions in the established inventory of architectural heritage or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value; not the demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³, single-family houses being excepted from this volume limit only; and not demolition in the context of infrastructure works with a volume greater than 250 m³","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4\n[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>\n(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-19f86fb107ea7c7278daba5d","versionId":"1512654","versionStart":"2024-08-24","quote":"2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Demolition contractor and the owner ordering the demolition.","evidenceIds":["e1"]},"action":{"text":"May completely demolish free-standing structures or constructions without an environmental permit for urban-development acts, if all four requirements are met.","evidenceIds":["e1"]},"conditions":[{"text":"Complete demolition (volledige afbraak) of a free-standing (vrijstaand) structure or construction; partial demolition is not covered by this paragraph. All four requirements (the exceptions below) must be met.","evidenceIds":["e1"]},{"text":"Art. 1.6, second paragraph: the decree applies to urban-development acts concerning demolition in chapter 13 also where the acts lie in the watercourse strips that art. 1.6, first paragraph, otherwise excludes.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not for small elements and constructions, isolated or part of a whole, that matter for the quality of the living environment, have a folkloric, historical or aesthetic value, serve as a reference for the people of a neighbourhood, or contribute to the local population's sense of belonging to a place. The text gives examples: fountains, kiosks, pumps, crosses, wayside chapels, enclosure walls, bake houses and ice cellars.","evidenceIds":["e2"]},{"text":"Not for buildings or constructions in the established inventory of architectural heritage, or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value.","evidenceIds":["e3"]},{"text":"Not for demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³ (the 5,000 m³ limit does not apply to single-family houses; the other requirements still do), nor for demolition in the context of infrastructure works with a volume greater than 250 m³.","evidenceIds":["e4"]}],"timing":[{"text":"Requirements 3° and 4° in their current wording since 1 January 2023; the exclusion of areas designated on the regional plans or in comparable prescriptions in 2° since 24 August 2024.","evidenceIds":["e5"]},{"text":"The reference in 2° to art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013 has an undetermined entry into force in the Justel footnote (BVR 2014-01-17/15, art. 11); the Codex version of art. 13.2 from 24 August 2024, without an end date, contains it.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Greater than 1,000 m³ for non-residential buildings; greater than 5,000 m³ for mainly residential buildings other than single-family houses; greater than 250 m³ for demolition in infrastructure works (the text excludes only volumes greater than these values).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex consolidation (flemish-permit-free-acts-decree-2010-07-16-codex) shows art. 13.2 only in its version from 24 August 2024, without an end date, with the same wording of the first paragraph (p-19f86fb107ea7c7278daba5d, e8); the Justel footnotes of art. 13.2 end with BVR 2024-06-07/26 (in force 24 August 2024), and the Justel list of amending acts names the decrees of 6 February 2026, 10 July 2026 and 16 October 2026 as amending other articles, not art. 13.2 (p-d9939fc293e447dd3ba1e66c). The archived amending decrees of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) and 10 July 2026 (flemish-permit-free-acts-architect-amendment-decree-2026-07-10) do not amend art. 13.2 or art. 1.6, and chapter 7 (art. 34) of the archived decree of 16 October 2026 (flemish-environment-technical-amending-decree-2026-10-16) only inserts art. 12/1.6 in this decree. The Official Gazette texts were not read.","Whether a building is 'free-standing' (vrijstaand) was not researched. Art. 13.2, first paragraph, was also amended from 1 January 2016 ('vastgesteld') and 23 February 2017 (environmental permit for urban-development acts); those footnotes are in the same passage.","Justel footnote (1) of art. 13.2 (e7) gives the entry into force of the bracketed reference to art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013 in requirement 2°, inserted by BVR 2014-01-17/15, art. 11, as 'onbepaald' (undetermined). The archived Codex consolidation shows art. 13.2 in its version from 24 August 2024, without an end date, with that reference in the text (e8). The commencement provisions of BVR 2014-01-17/15 were not read; the exact legal basis of the inventory cited in 2° is therefore not verified, while the exclusion of buildings in the established inventory of architectural heritage is not affected in substance.","A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. This exemption from the urban-development permit is not a permission under heritage, waste or asbestos rules.","Art. 1.6, first paragraph, makes the decree inapplicable to acts wholly or partly in the five-metre strip along classified watercourses or their bed, the easement zone along ditches of general interest or a delimited bank zone; its second paragraph (inserted from 1 January 2023, amended from 1 January 2025) makes the decree applicable in derogation to urban-development acts concerning demolition in chapter 13, so this chapter 13 exemption is not excluded in those strips (p-413f6dff82de3eb96e2d2524).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","Demolishing or removing installations or constructions that fall under the decree (art. 13.1) is in lk-157f3d82-019d-4e3e-af49-f944c8683f3c; the demolition of pavements (art. 13.2, second paragraph), with its own condition only, is in lk-0bff45f5-37b0-44f5-9420-81454ef21e62.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","evidenceIds":["e1"],"note":"Atomic successor of the compound chapter 13 demolition record: art. 13.2, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9","e6","e5"],"note":"Latest start among the parts this record states: the present wording of art. 1.6, second paragraph (decree of 7 June 2024, art. 2). The exemption of art. 13.2, first paragraph, itself has its present wording since 24 August 2024. The start of the reference to art. 4.1.1 of the Immovable Heritage Decree in requirement 2° is undetermined in the Justel footnote; see the timing."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text updated to 26 November 2026."},"verifiedOn":"2026-12-29"}}
```

## lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06

- inputSha256: `1aaffe0a738485c5614bdd9568462aa82e4dbd452a02013315b1e542136f4f5f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-f7b77e2e9d11a511ac163ee0 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-2d70678efa83d0571847bd42 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-65ea7773e3b468b5f96c5801 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-1d2956d50ab6bd55ffb2d8b4 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-67cfd423e5685fadb7f67109 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-06778d112c2feeb177550316 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","kind":"reference","title":"Liquid fuel storage rooms of heating departments: title 5 of Book III of the Codex on well-being at work applies, also in buildings without workplaces (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is niet van toepassing:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"1° op transportvoertuigen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"3° op hoeveelheden kleiner dan:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"b) 500 liter ontvlambare vloeistoffen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"c) 3 000 liter brandbare vloeistoffen;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"4° op voedingshouders van voertuigen en motoren met inwendige verbranding;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"5° op vloeibaar gemaakte ontvlambare gassen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof."},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-67cfd423e5685fadb7f67109","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The decree names no duty-holder for this reference; the duty-holders are those named in title 5 of Book III of the Codex, which were not analysed for this record.","evidenceIds":["e1"]},"action":{"text":"The requirements of title 5 \"Storage places for flammable liquids\" of Book III of the Codex on well-being at work apply to liquid fuel storage rooms, and also to liquid fuel storage rooms in buildings where there are no workplaces, with modifications (see the exception below and the separate retention record).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 itself applies to storage places of extremely flammable, highly flammable, flammable and combustible liquids (Codex art. III.5-1, first paragraph).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2 does not apply. Whether title 5 then applies on its own terms (for example where there are workplaces) is outside this record.","evidenceIds":["e5","e6"]},{"text":"In buildings without workplaces, art. III.5-8 and point 2.1 of annex III.5-1, which refer to art. 52 of the General Regulation for Labour Protection (ARAB), do not apply.","evidenceIds":["e2","e3"]},{"text":"Title 5 does not apply (Codex art. III.5-1, second paragraph) to transport vehicles; manufacturing equipment in which products are processed and the pumps and buffer vessels linked to production; quantities below 50 litres of extremely and highly flammable liquids, 500 litres of flammable liquids or 3 000 litres of combustible liquids; fuel tanks of vehicles and internal combustion engines; liquefied flammable gases; and dispensers such as petrol and diesel pumps.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.6.2 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2 first and second sentences and point 4.9 of annex 7 to the royal decree of 7 July 1994. The content of title 5 of Book III of the Codex (wellbeing-at-work-code-2017), of art. III.5-8 and of point 2.1 of annex III.5-1 was not analysed beyond art. III.5-1; art. 52 ARAB was not read. Terms such as heating department and fuel storage room are defined in annex 1, archived only as an image.","LR5 improvement 2026-12-16: split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states one of them with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from wellbeing-at-work-code-2017 now cite the fresh official Justel copy archived as wellbeing-at-work-code-2017-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from fire-safety-royal-decree-1994 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e21","e22"],"note":"Start of chapter 4 of annex 7 (points 4.2, 4.6.2 and 4.9), inserted by art. 52 of the royal decree of 20 May 2022. The quoted parts of Art. 1 and of Codex Art. III.5-1 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef

- inputSha256: `82db8d3bfc2190b97998adef48661e927a6238e553fed4041a5fa2f121788747`
- dependencyDigests: `{"lk-5d00c73c-8c45-4903-be37-16048a905d2f": "37aa633f92b235c16cdcb3026589a745e4a1e4299844ef57398ec76c0a249e2d"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (context), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (cited), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef","kind":"exception","title":"Derogation from the white-collar economic-suspension supplement (Act of 3 July 1978, art. 77/1, § 6): the 'Company plans' Commission must grant a lower supplement than art. 77/4, § 7 requires for a company plan of an undertaking without union delegation (§ 2, 3°) that concluded an agreement with all its white-collar employees and shows effective consultation with all of them; it may grant one for plans under § 2, 2° and 3° if it considers it justified, by unanimous decision; the supplement may never be below EUR 2","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"The 'Company plans' Commission of art. 77/1, § 3.","evidenceIds":["e1"]},"action":{"text":"Grants a derogation from the amount of the supplement of art. 77/4, § 7 for company plans under § 2, first paragraph, 3° (undertakings without union delegation) where both conditions are met (§ 6, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Condition 1°: the undertaking concluded an agreement to that end with all white-collar employees of the undertaking.","evidenceIds":["e2"]},{"text":"Condition 2°: the undertaking shows that there was effective consultation with all white-collar employees of the undertaking.","evidenceIds":["e3"]},{"text":"Separately, for company plans under § 2, first paragraph, 2° and 3°, the Commission may grant a derogation from the art. 77/4, § 7 amount if it considers it justified; this decision must be unanimous (§ 6, second paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012; § 6 carries no later amendment marker in the archived consolidated text.","evidenceIds":["e6"]}],"quantities":[{"text":"Floor: the supplement set under § 6 may not be less than EUR 2 (the art. 77/4, § 7 supplement is due per day not worked).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1. This successor states the § 6 derogation only, with its mandatory first-paragraph case (wording 'staat ... toe'), its discretionary unanimous second-paragraph case and the EUR 2 floor; the eligibility cascade is in lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the § 3 procedure in lk-e8c907e8-8307-4523-9b11-335a2990ac17.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026.","The derogation applies only to company plans, not to collective agreements. How the Commission records or communicates a derogation, and its practice, were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e5"],"note":"Atomic successor: art. 77/1, § 6 (derogation from the art. 77/4, § 7 supplement)."},{"type":"EXCEPTION_TO","target":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","evidenceIds":["e1","e4"],"note":"Derogates from the amount of the art. 77/4, § 7 supplement; art. 77/4, § 7, fifth paragraph, excepts such derogations from its EUR 5 minimum."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23bf0453-8653-4058-b393-280b2ea1fd70

- inputSha256: `74fdee6a014a5906ab1a9b68d209629844f898dd42de686bd2883a6922daaec2`
- dependencyDigests: `{"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7": "399add338ae6687ca3c5bc469ef7d78d356a13a5b98186d6cebd545f7e0dd217", "lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42": "fef037ff367a2847d3f93a4974032f1604421b1d848725a0cf33793790ae74de", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "615db575b3fd19736af5cd6817a9a34cc35dc8ac4d532093fff6f5b99e86ff20", "lk-e0ee7ef8-7827-41a5-baa3-666cf6022180": "11b331af9e5b189050876cdeb7a2a9fe3ab80a61e996fda534535c859fbcc47e"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (cited), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (context), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (cited), employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (context), employment-contracts-act-1978-recopy-2026-12/p-3d86d545d956b35cea9d92d8 (context), employment-contracts-act-1978-recopy-2026-12/p-56356583f1d75137596b66b9 (cited), employment-contracts-act-1978-recopy-2026-12/p-dee04390cef311544ff6fd7f (context), employment-contracts-act-1978-recopy-2026-12/p-796512384cb6d4613548a38e (context), employment-contracts-act-1978-recopy-2026-12/p-d566ab74640364c4563b2dd7 (cited), employment-contracts-act-1978-recopy-2026-12/p-22401e8e653174c47d871eb1 (context), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, §§ 1 and 4): seven days' posted or individual notice and same-day electronic communication of the notice to the RVA, repeated whenever the suspension days are increased or partial work becomes full suspension","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-56356583f1d75137596b66b9","quote":"Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités."},{"id":"e19","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming."},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst."},{"id":"e26","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4) and is bound by a collective agreement or approved company plan under art. 77/1, § 2, and that applies economic suspension or partial work to white-collar employees under art. 77/4.","evidenceIds":["e18","e10","e9","e1"]},"action":{"text":"Gives notice by posting in the premises, or by individual written notice to each employee concerned, and sends the notice to the RVA electronically on the same day; repeats the § 1 formalities whenever the number of suspension days is increased or partial work becomes full suspension.","evidenceIds":["e2","e4","e5","e6"]},"conditions":[{"text":"Lack of work for economic causes; full suspension or partial work with at least two working days a week.","evidenceIds":["e1"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e18","e10","e23","e24","e25","e9"]},{"text":"Prior filing: at least fourteen days before art. 77/4 can be applied, the employer sends by registered letter to the RVA unemployment office the form proving the art. 77/1 conditions (art. 77/3). This is a separate prior filing, not the seven-day notice.","evidenceIds":["e11"]},{"text":"Posted notice states the employees concerned (name, first names, municipality of residence), number and dates of suspension days per employee, start and end dates, and the employer's commitment to comply with art. 30quinquies, second paragraph (the lack of work must be independent of the employer's will, which it is not where the employer outsources to third parties the work the suspended employees would normally do); an individual notice states items 2°, 3° and 4°, not the identification of item 1°.","evidenceIds":["e7","e3","e8","e12","e13","e14"]},{"text":"Each notice covers one or more whole calendar weeks (art. 77/7, second paragraph).","evidenceIds":["e16"]},{"text":"Channel of the RVA communication: the electronic address and RVA form under art. 2 of the royal decree of 14 November 2011, which names art. 77/4, § 1, fifth paragraph; a registered letter (or fax) may replace it in the cases of art. 3 of that decree.","evidenceIds":["e5","e19","e20"]},{"text":"Suspension under art. 77/4 is possible only once the employee has been granted all full catch-up rest days due (art. 77/5, § 1).","evidenceIds":["e17"]}],"timing":[{"text":"At least seven days in advance, the day of posting or notice not included.","evidenceIds":["e2","e4"]},{"text":"Electronic communication to the RVA on the day of posting or individual notice.","evidenceIds":["e5"]},{"text":"Art. 77/4 in force since 1 January 2012 (Act of 12 April 2011); the art. 30quinquies commitment (item 4°) since 15 February 2018 (Act of 15 January 2018).","evidenceIds":["e21","e22","e12"]}],"quantities":[{"text":"Full suspension and partial work only within the periods of the collective agreement or company plan, and at most sixteen and twenty-six calendar weeks per calendar year respectively (art. 77/7).","evidenceIds":["e15"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4 §§ 1 and 4, read with arts. 77/1 to 77/3, 77/5 and 77/7 and art. 30quinquies in the archived consolidated Act. The posted notice contains personal data of employees; Flie should not publish it beyond what the law requires. The combination rule of art. 77/7 (two weeks of partial work equal one week of full suspension), art. 77/5, § 2 (postponement while average working time is exceeded) and the sanctions of art. 77/4, § 6 (record lk-e723b887) are in their own records.","The RVA form, its instructions and the content of the applicable collective agreement or company plan are not archived here (unknown). No executable rule; empty collections do not imply absence.","Consequence: an employer that does not comply with the § 1 notice formalities owes the white-collar employee normal wages for seven days from the first day of actual suspension (art. 77/4, § 6, first paragraph; held with the other wage sanctions in lk-e723b887-29ed-403b-a23e-b5db1349fd5f). The same-day communication of the economic causes to the works council or union delegation (§ 2) is held in lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58; the monthly report of the first actual day of suspension (§ 1/1) in lk-d3ce7f2e-784b-4c65-9126-5a303469df53. Amendments to the Act of 3 July 1978 after the archived Justel consolidation were not checked.","History: the LR5 improvements of 16 December 2026 recorded in lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802 (scope and prerequisites added; DEPENDS_ON retargeted to lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the art. 77/1, § 2 cascade restated) are carried over unchanged.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1). This record holds only the § 1 notice and RVA communication and the § 4 repeat duty. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from rva-communications-royal-decree-2011 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e2","e5"],"note":"Atomic successor: art. 77/4, § 1 notice and same-day RVA communication, with the § 4 repeat duty."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e9","e10"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."},{"type":"DEPENDS_ON","target":"lk-e0ee7ef8-7827-41a5-baa3-666cf6022180","evidenceIds":["e11"],"note":"Art. 77/3: registered notice to the RVA at least fourteen days before art. 77/4 can be applied (target record)."},{"type":"DEPENDS_ON","target":"lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42","evidenceIds":["e15","e16"],"note":"Art. 77/7: periods, caps and whole-calendar-week notices (target record)."},{"type":"DEPENDS_ON","target":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","evidenceIds":["e17"],"note":"Art. 77/5: suspension only after full catch-up rest days are granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e22","e21","e26"],"note":"Art. 77/4, § 1, of the Act of 3 July 1978: the commitment in item 4 comes from art. 10 of the Act of 15 January 2018, in force 15 February 2018. That is the latest start among the parts stated. The rest of art. 77/4 applies from 1 January 2012 and the RVA channel names it from 1 August 2016. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d57f015-b827-4c2c-b7fa-37762747843c

- inputSha256: `9a03313c845996ed3c56f51b8d5f3bc9202c734d6f5d3cabc6ba7a018f5a6fe8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (cited), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d57f015-b827-4c2c-b7fa-37762747843c","kind":"reference","title":"Training plan for temporary unemployment: form and content to be set by the King (entry into force undetermined)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"De Koning bepaalt de vorm en de inhoud van het opleidingsplan"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan."}],"actor":{"text":"The King.","evidenceIds":["e1"]},"action":{"text":"Sets the form and content of the training plan referred to in art. 49, § 2, second paragraph, art. 50, fourth paragraph, and art. 51, § 3quater, second paragraph, of the Act, and the rules for keeping it or sending it to the RVA (first paragraph); sets the types of training to be given under the plan (second paragraph).","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"Inserted by art. 48 of the Act of 27 December 2012; the archived consolidated text gives its entry into force as 'onbepaald' (undetermined). That annotation is Justel's navigation note, not the commencement clause itself; the Act of 27 December 2012 is not archived, so its commencement provision and any royal decree bringing art. 51ter into force were not read and remain unknown.","evidenceIds":["e2"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","On the archived text art. 51ter is not shown as in force; no current training-plan duty is inferred from it and there is nothing to model until a commencement instrument is found.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: The action now quotes the storage or transmission clause, the second paragraph (types of training) and the exact cross-references (art. 49, § 2, second paragraph; art. 50, fourth paragraph; art. 51, § 3quater, second paragraph); the timing now says the Justel annotation is not the commencement clause and that the Act of 27 December 2012 is not archived. Not-in-force status unchanged.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-5d00c73c-8c45-4903-be37-16048a905d2f

- inputSha256: `37aa633f92b235c16cdcb3026589a745e4a1e4299844ef57398ec76c0a249e2d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (context), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context), employment-contracts-act-1978-recopy-2026-12/p-d566ab74640364c4563b2dd7 (context), employment-contracts-act-1978-recopy-2026-12/p-22401e8e653174c47d871eb1 (cited), employment-contracts-act-1978-recopy-2026-12/p-c7fb7a14aca5f997617936e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","kind":"financial","title":"Supplement on top of unemployment benefit for each day a white-collar employee does not work under art. 77/4: amount set by the collective agreement or company plan, at least equal to the comparator supplement, and at least EUR 5 a day where no collective agreement fixes it, unless the Commission granted a derogation","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-22401e8e653174c47d871eb1","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying the white-collar economic suspension scheme of art. 77/4.","evidenceIds":["e1"]},"action":{"text":"Pays the employee a supplement on top of the unemployment benefit for every day not worked under art. 77/4 (§ 7, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"The amount is set by the collective agreement concluded under the Act of 5 December 1968 or by the company plan of section 1 (art. 77/1) (§ 7, third paragraph).","evidenceIds":["e8","e9"]},{"text":"The supplement is at least equivalent to the supplement granted to the same employer's manual workers who receive unemployment benefits for suspension under art. 51 (economic unemployment of manual workers); failing such manual workers, to the supplement of the collective agreement of the joint body the employer would fall under if it employed manual workers; failing such an agreement, to the minimum amount set by or under art. 51 (§ 7, fourth paragraph).","evidenceIds":["e2","e10","e11"]}],"exceptions":[{"text":"A collective agreement made generally binding by the King may charge the payment of the supplement to the subsistence-security fund instead of the employer (§ 7, second paragraph).","evidenceIds":["e4"]},{"text":"The EUR 5 minimum does not apply where the 'Company plans' Commission of art. 77/1, § 3 granted a derogation under art. 77/1, § 6 (conditions and the EUR 2 floor in lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef).","evidenceIds":["e13"]}],"timing":[{"text":"§ 7 in its current wording in force since 1 January 2012 (art. 77/4 inserted by art. 21 of the Act of 12 April 2011).","evidenceIds":["e14"]},{"text":"Not in force on the archived text: the sixth paragraph of § 7 (at least double the minimum for each unemployment day on which the employee had no right to training under the art. 77/8 training plan) and art. 77/8 itself were inserted by the Act of 27 December 2012 with entry into force 'onbepaald' (undetermined). They are not part of the operative rule of this record; their commencement instrument was not found.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"Minimum EUR 5 per day not worked under this chapter wherever no collective agreement as referred to in the third paragraph fixes the amount, so also where the amount rests only on a company plan, unless the Commission granted an art. 77/1, § 6 derogation (§ 7, fifth paragraph).","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4, § 7 (and art. 77/8 for the not-in-force sixth paragraph). Applicable sector or company supplements (e.g. PC 200 or the agreements of the joint body for manual workers) were not read. This supplement is separate from the supplement of art. 29 of the Act (lk-ac81ed72-edfd-432d-9177-a8d669016410), which art. 29 grants 'onverminderd' (without prejudice to) the art. 77/4, § 7 supplement; the two are not conflated here.","No later amendment of § 7 than the Act of 27 December 2012 appears in the archived consolidated text (updated to 15 June 2026). No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: Conditions now quote § 7, third and fourth paragraphs; the EUR 5 quantity states its trigger and the art. 77/1, § 6 derogation; the doubling rule moved to timing as not in force; the art. 29 supplement is cross-referenced as separate.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e14"],"note":"Art. 77/4, § 7, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The sixth paragraph (double supplement) has an undetermined start and is stated in the record as not in force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58

- inputSha256: `99b587e91d6858a012b04ed0cb125343e4ad72ea8e0deef272a8a59e821471ea`
- dependencyDigests: `{"lk-23bf0453-8653-4058-b393-280b2ea1fd70": "74fdee6a014a5906ab1a9b68d209629844f898dd42de686bd2883a6922daaec2", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "615db575b3fd19736af5cd6817a9a34cc35dc8ac4d532093fff6f5b99e86ff20"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (context), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (context), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, § 2): on the same day as the § 1, second paragraph notice, the employer communicates to the works council or, where there is none, to the union delegation the economic causes that justify the full suspension or the partial-work scheme","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4), is bound by a collective agreement or approved company plan under art. 77/1, § 2, and gives notice of economic suspension or partial work of white-collar employees under art. 77/4, § 1.","evidenceIds":["e6","e7","e8","e1"]},"action":{"text":"Communicates to the works council or, where there is no works council, to the union delegation the economic causes that justify the full suspension of the contract or the introduction of the partial-work scheme.","evidenceIds":["e1"]},"conditions":[{"text":"The employer gives notice under art. 77/4, § 1 of a full suspension or partial work with at least two working days a week for lack of work for economic causes (posting at least seven days in advance, which may be replaced by individual written notice).","evidenceIds":["e3","e4","e5"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The same day as the notice of § 1, second paragraph.","evidenceIds":["e1","e2"]},{"text":"Art. 77/4 in force since 1 January 2012 (inserted by the Act of 12 April 2011, art. 21).","evidenceIds":["e9"]}],"limitations":["Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). Art. 77/4 was inserted by the Act of 12 April 2011, art. 21, in force 1 January 2012; § 2 carries no later amendment marker in the archived text. Amendments after the archived Justel consolidation were not checked.","Not stated in art. 77/4 and unknown: the form of the communication and what it must contain beyond the economic causes; whether, where the posting of § 1, second paragraph is replaced by individual written notices (§ 1, fourth paragraph), the same day is that of the individual notices; and whether a repeated § 1 notice under § 4 triggers a new § 2 communication, since § 4 names only § 1. Art. 77/4, § 6 attaches the normal-wage sanction to the § 1 notice formalities ('De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving'; lk-e723b887-29ed-403b-a23e-b5db1349fd5f), not to § 2; whether another provision (for example the Social Penal Code) sanctions a failure to communicate under § 2 was not checked.","The § 1 notice and RVA communication are held in lk-23bf0453-8653-4058-b393-280b2ea1fd70, which also carries the prerequisites (art. 77/3 prior filing, art. 77/5 catch-up rest, art. 77/7 periods and caps). The content of the applicable collective agreement or company plan is not archived here.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1). This record holds only the § 2 communication of the economic causes to the works council or union delegation. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e1"],"note":"Atomic successor: art. 77/4, § 2 communication of the economic causes to the works council or union delegation."},{"type":"DEPENDS_ON","target":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","evidenceIds":["e1","e4"],"note":"The § 2 communication is due on the day of the § 1, second paragraph notice held in the target record."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e8","e7"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e9"],"note":"Art. 77/4, § 2, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa

- inputSha256: `5a236640fce233cd47b24a79b308fae244cd47ba86fe5be226a3d7a5ef0b65b9`
- dependencyDigests: `{"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06": "1aaffe0a738485c5614bdd9568462aa82e4dbd452a02013315b1e542136f4f5f"}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017/p-e14b90b72250d85a6888a348 (context), wellbeing-at-work-code-2017/p-9731886e2fcce40d31195b68 (cited), wellbeing-at-work-code-2017/p-116dacb7c4db61b2bed3cfbe (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa","kind":"obligation","title":"Building without workplaces: the building manager keeps the test and leak-tightness reports of liquid fuel storage rooms available to inspectors (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The manager of the building (beheerder van het gebouw); the term is not defined in the archived text.","evidenceIds":["e2"]},"action":{"text":"Keeps the reports of the tests and leak-tightness examinations available to the officials charged with supervision.","evidenceIds":["e2"]},"conditions":[{"text":"A liquid fuel storage room in a building where there are no workplaces, to which title 5 of Book III of the Codex applies through point 4.6.2 with modifications; this retention duty is one of those modifications.","evidenceIds":["e1","e3"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 applies only to storage places of extremely flammable, highly flammable, flammable and combustible liquids, within its own scope and exclusions (Codex art. III.5-1; see the reference record).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2, and with it this duty, does not apply.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022. The text sets no retention period.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2, second sentence, second indent, and point 4.9 of annex 7 to the royal decree of 7 July 1994. Which tests and leak-tightness examinations title 5 requires, by whom and how often was not analysed; which officials supervise is not stated in this point.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) found joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states the retention duty with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."},{"type":"DEPENDS_ON","target":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","evidenceIds":["e1"],"note":"The duty is a modification of the application of title 5 to fuel storage rooms in buildings without workplaces."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1, Art. III.5-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-efc534bfca2b33939fbe954b (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0887e8391b47c67ebce7d3c6 (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.2.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;
3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4
[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4
----------
(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 64, 007; Inwerkingtreding : 01-01-2016>
(3)<BVR 2015-11-27/29, art. 684, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b71a12493a95ced571d2f1a6 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak of volledige bovengrondse afbraak van een bestaande pyloon of mast en aanhorigheden zoals leidingen en omvormingsstations.]1
----------
(1)<Ingevoegd bij BVR 2018-09-28/07, art. 28, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 13/1.
<Opgeheven bij BVR 2021-04-02/34, art. 2, 017; Inwerkingtreding : 01-05-2022>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-a6815242aed29e097b6ef95e (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.
6° het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-19f86fb107ea7c7278daba5d (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde;
3° het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;
4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-dcc034b5d162d9f38fb70cb8 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van elektrische laadpalen op of aan bestaande, hoofdzakelijk vergunde of vergund geachte verhardingen.
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-f7b77e2e9d11a511ac163ee0 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die vóór 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-2d70678efa83d0571847bd42 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1° op transportvoertuigen;
2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3° op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4° op voedingshouders van voertuigen en motoren met inwendige verbranding;
5° op vloeibaar gemaakte ontvlambare gassen;
6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-65ea7773e3b468b5f96c5801 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-2. § 1. Voor de toepassing van deze titel wordt verstaan onder:
1° opslag: het bewaren van vloeistoffen in recipiënten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2° opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipiënten op te slaan;
3° zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 ° C en het kookpunt gelijk aan of lager dan 35 ° C;
4° licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 ° C;
5° ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 ° C, maar minstens 21 ° C;
6° brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 ° C en hoger is dan 55 ° C;
7° verplaatsbare recipiënten: alle niet vast opgestelde recipiënten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieprocédé;
8° deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9° gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10° open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11° veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3° tot 6° ;
12° ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13° vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, § 1, II, 3° van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14° tanks: vast opgestelde bovengrondse reservoirs.
§ 2. De vlampunten bedoeld in § 1, 3° tot 6°, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-1d2956d50ab6bd55ffb2d8b4 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017-recopy-2026-12 p-67cfd423e5685fadb7f67109 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017-recopy-2026-12 p-06778d112c2feeb177550316 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/1.[1 § 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :
1° een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
3° bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
4° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1° tot 4° moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
§ 3. Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;
- het ondernemingsplan voldoet aan de bepalingen van § 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
§ 4. Onder onderneming in moeilijkheden wordt begrepen :
1° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substantiële daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4° de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substantiële daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substantiële daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
§ 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in § 4, eerste lid, 2°, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3.
§ 6. De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-6518e7ffcbf5dd66faa275b1 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden vóór de in artikel 28, 2°, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3d86d545d956b35cea9d92d8 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> § 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide à la Jeunesse of door het Comité Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van één of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
§ 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in § 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in § 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in § 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorieën van werknemers.
```

### employment-contracts-act-1978-recopy-2026-12 p-56356583f1d75137596b66b9 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-dee04390cef311544ff6fd7f (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30sexies. [1 § 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide à la Jeunesse of door het Comité Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1° met één week vanaf 1 januari 2019;
2° met twee weken vanaf 1 januari 2021;
3° met drie weken vanaf 1 januari 2023;
4° met vier weken vanaf 1 januari 2025;
5° met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2° tot en met 5°.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, § 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
§ 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
§ 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
§ 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
§ 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978-recopy-2026-12 p-796512384cb6d4613548a38e (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-d566ab74640364c4563b2dd7 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-22401e8e653174c47d871eb1 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, § 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-4d57f015-b827-4c2c-b7fa-37762747843c)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (cited by lk-4d57f015-b827-4c2c-b7fa-37762747843c)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (context by lk-4d57f015-b827-4c2c-b7fa-37762747843c)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c7fb7a14aca5f997617936e0 (context by lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 78.
<Opgeheven bij W 2013-12-26/08, art. 46, 080; Inwerkingtreding : 01-01-2014>
```

### wellbeing-at-work-code-2017 p-e14b90b72250d85a6888a348 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die v��r 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-9731886e2fcce40d31195b68 (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1� op transportvoertuigen;
2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3� op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4� op voedingshouders van voertuigen en motoren met inwendige verbranding;
5� op vloeibaar gemaakte ontvlambare gassen;
6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017 p-116dacb7c4db61b2bed3cfbe (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-2. � 1. Voor de toepassing van deze titel wordt verstaan onder:
1� opslag: het bewaren van vloeistoffen in recipi�nten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2� opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipi�nten op te slaan;
3� zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 � C en het kookpunt gelijk aan of lager dan 35 � C;
4� licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 � C;
5� ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 � C, maar minstens 21 � C;
6� brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 � C en hoger is dan 55 � C;
7� verplaatsbare recipi�nten: alle niet vast opgestelde recipi�nten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieproc�d�;
8� deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9� gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10� open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11� veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3� tot 6� ;
12� ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13� vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, � 1, II, 3� van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14� tanks: vast opgestelde bovengrondse reservoirs.
� 2. De vlampunten bedoeld in � 1, 3� tot 6�, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

