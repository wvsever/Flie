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
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd

- inputSha256: `e5b6450a5e6ec5c31de08728bfdd1bc04bd3c1337c2d3275caa6b1f5797a472b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-cd16825060481468011b4882 (cited), eu-reach-regulation-1907-2006/p-6ec2dc71fcd97e1bf8642e87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd","kind":"prohibition","title":"REACH Annex XVII entry 31(3): creosote-treated wood allowed under point 2(b) or (c) may not be used inside buildings or to make garden furniture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cd16825060481468011b4882","quote":"Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cd16825060481468011b4882","quote":"binnen gebouwen, ongeacht de bestemming ervan;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cd16825060481468011b4882","quote":"voor de vervaardiging van tuinmeubilair, zoals picknicktafels;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cd16825060481468011b4882","quote":"b) mag hout dat overeenkomstig punt a) in industriële installaties of door professionele gebruikers is behandeld en dat voor het eerst in de handel wordt gebracht of in situ wordt herbehandeld, uitsluitend door professionele gebruikers en in industriële toepassingen worden gebruikt, bijvoorbeeld voor spoorwegen, bij de transmissie van elektriciteit en telecommunicatie, voor omheiningen, voor agrarische doeleinden (bv. palen ter ondersteuning van bomen) en in haveninstallaties en waterwegen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cd16825060481468011b4882","quote":"c) is het verbod op het in de handel brengen van punt 1 niet van toepassing op hout dat vóór 31 december 2002 met de onder a) tot en met i) genoemde stoffen is behandeld, indien dit hout als tweedehands product voor hergebruik in de handel wordt gebracht."}],"actor":{"text":"Anyone using wood treated with an entry 31 substance (creosote and related coal tar products) that falls under point 2(b) or (c).","evidenceIds":["e1","e4","e5"]},"action":{"text":"May not use this treated wood (1) inside buildings, whatever their purpose, or (2) to make garden furniture such as picnic tables.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Point 2(b) wood: treated under point 2(a) in industrial installations or by professional users, and placed on the market for the first time or retreated in situ. Point 2(b) allows its use only by professional users and in industrial applications.","evidenceIds":["e4"]},{"text":"Point 2(c) wood: treated before 31 December 2002 with a substance listed in entry 31(a) to (i) and placed on the second-hand market for reuse. Point 2(c) lifts only the marketing ban of point 1.","evidenceIds":["e5"]},{"text":"Each of the two banned uses applies on its own.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"31 December 2002 is the date before which wood under point 2(c) must have been treated.","evidenceIds":["e5"]}],"limitations":["Entry 31 point 3 as it stands in the archived consolidation of 22 June 2026. The other uses banned by point 3 (toys, playgrounds, parks, gardens and other outdoor leisure facilities with a risk of frequent skin contact, and certain containers, packaging and other materials) are not stated in this record. Whether a creosote product or treated article is currently authorised under biocidal products law was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Announced replacement not verified: an independent review of 12 December 2026 reports that Regulation (EU) 2026/2593 replaces entry 31, enters into force on 16 December 2026 and applies from 16 December 2027. That regulation is not archived and was not read, so its content and dates are unknown here. This record states only the archived text; a separate record for the new version needs the authentic amendment.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-0c129510-b685-4d54-bd99-046fb6dbce6a

- inputSha256: `17cb71c6594f8a69f61b1ce9bcc969ff484926430eaccf605890fe0b483e8c6f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context), eu-reach-regulation-1907-2006/p-877766a5e384e0be0e108368 (cited), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (cited), eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0c129510-b685-4d54-bd99-046fb6dbce6a","kind":"prohibition","title":"REACH Annex XVII entry 59(1)(c): professional users may not use paint strippers with 0.1% dichloromethane or more, unless the Member State where they work allows it","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"door beroepsmatige gebruikers worden gebruikt na 6 juni 2012."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"i) „beroepsmatige gebruiker”: iedere natuurlijke of rechtspersoon, met inbegrip van werknemers en zelfstandigen, die in het kader van zijn beroepsactiviteit buiten een industriële installatie verf afbijt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.\nEen van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:\na) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;\nb) gebruik van deugdelijke ventilatie;\nc) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen."}],"actor":{"text":"Professional users: any natural or legal person, including workers and self-employed workers, who strips paint in the course of a professional activity outside an industrial installation.","evidenceIds":["e2","e4"]},"action":{"text":"May not use paint strippers containing dichloromethane in a concentration of 0.1% or more by weight.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The work takes place outside an industrial installation, which the entry defines as a facility used for paint stripping. Use inside such an installation falls under point 4, not under this ban.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Point 2: a Member State may allow, on its territory and for certain activities, use by professional users who have received specific training, and the marketing of the strippers for supply to them. Training alone does not lift the ban.","evidenceIds":["e3"]},{"text":"The Member State must lay down provisions to protect these users and inform the Commission. They must include that the professional user holds a certificate accepted by the Member State where the user works, or gives other documentary evidence, or is otherwise approved by that Member State, showing proper training and competence to use the strippers safely.","evidenceIds":["e6"]},{"text":"Point 3: a professional user relying on the derogation may work only in Member States that have used it. The training covers at least health risks and substitutes, adequate ventilation and adequate personal protective equipment.","evidenceIds":["e7"]}],"timing":[{"text":"The ban applies after 6 June 2012.","evidenceIds":["e2"]}],"quantities":[{"text":"0.1% or more by weight of dichloromethane in the paint stripper.","evidenceIds":["e1"]}],"limitations":["Entry 59 points 1(c), 2 and 3. Whether Belgium has used the derogation is unknown: no Belgian measure was established, and the Commission's public list of Member States was not read. No permission may be assumed. Points 1(a) and (b) on marketing, point 4 on industrial installations and point 5 on packaging text are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-272f6b8c-fb0e-49db-98bb-3d47950cb091

- inputSha256: `51b6e4516c170a3360084287dc7ab8f2f4d8d80d92763b27b5809b8311860a85`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f63a696e13edbd75bad9733 (context), eu-reach-regulation-1907-2006/p-f2bc2a893a5cdad158f2fcfe (cited), eu-reach-regulation-1907-2006/p-ddff64ab5f22c70599bf65e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-272f6b8c-fb0e-49db-98bb-3d47950cb091","kind":"threshold","title":"REACH Annex XVII entry 47(1): cement and cement-containing mixtures may not be placed on the market or used with more than 2 mg/kg soluble chromium VI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f2bc2a893a5cdad158f2fcfe","quote":"Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f2bc2a893a5cdad158f2fcfe","quote":"De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f2bc2a893a5cdad158f2fcfe","quote":"4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan."}],"actor":{"text":"Suppliers and users of cement and cement-containing mixtures.","evidenceIds":["e1"]},"action":{"text":"May not place cement or cement-containing mixtures on the market, or use them, when the soluble chromium VI content is above the limit.","evidenceIds":["e1"]},"conditions":[{"text":"The content is taken in the hydrated cement or mixture and related to the total dry weight of the cement.","evidenceIds":["e1"]},{"text":"Point 4: the standard adopted by the European Committee for Standardization (CEN) for testing the water-soluble chromium VI content of cement and cement-containing mixtures must be used as the test method to show compliance with point 1.","evidenceIds":["e3"]}],"exceptions":[{"text":"Controlled, closed, fully automated processes with machine-only handling and no possibility of skin contact.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 2 mg/kg (0.0002%) is prohibited.","evidenceIds":["e1"]}],"limitations":["Entry 47 points 1, 3 and 4. The entry does not give the number of the CEN standard; the standard is not archived and was not read. Nothing here shows that any product complies. This is a material restriction, not a worker exposure limit. The packaging information of point 2 is set out in record lk-8613ef7f-5e55-465e-9675-d79d41c2aacf.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-32c087e1-4fa2-43e8-912d-ad5c696170e1

- inputSha256: `3a428d998f4bda31091fc528df72517637d69947f8c9031a8e5aef8343935dcb`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fd04057003a78fa3aff8ee95 (cited), eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (cited), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-5893554e8767b045ca3c0937 (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","kind":"prohibition","title":"REACH Annex XVII entry 51(3): articles may not be placed on the market with 0.1% or more of DEHP, DBP, BBP or DIBP, alone or together, in the plasticised material","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fd04057003a78fa3aff8ee95","quote":"Bis(2-ethylhexyl)ftalaat (DEHP)\nCAS-nr. 117-81-7\nEG-nr. 204-211-0\nDibutylftalaat (DBP)\nCAS-nr. 84-74-2\nEG-nr. 201-557-4\nBenzylbutylftalaat (bbp)\nCAS-nr. 85-68-7\nEG-nr. 201-622-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Diisobutylftalaat (DIBP)\nCAS-nr. 84-69-5\nEG-nr. 201-553-2"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2."},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een van de volgende homogene materialen:\n— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;\n— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;\n— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;\n— kleefstoffen, afdichtingsmiddelen, verf en inkt;\nb)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;"}],"actor":{"text":"Anyone placing on the market articles that contain the entry 51 phthalates.","evidenceIds":["e1"]},"action":{"text":"May not place such articles on the market when the concentration of the listed phthalates, individually or in any combination, is 0.1% or more by weight of the plasticised material in the article, unless a point 4 exception applies.","evidenceIds":["e1"]},"conditions":[{"text":"The phthalates are bis(2-ethylhexyl) phthalate (DEHP, CAS 117-81-7), dibutyl phthalate (DBP, CAS 84-74-2), benzyl butyl phthalate (BBP, CAS 85-68-7) and diisobutyl phthalate (DIBP, CAS 84-69-5).","evidenceIds":["e3","e4"]},{"text":"Plasticised material means one of these homogeneous materials: PVC, PVDC, PVA and polyurethanes; any other polymer, including foams and rubber, except silicone rubber and natural latex coatings; surface coatings, non-slip coatings, finishes, decals and printed designs; adhesives, sealants, paints and inks.","evidenceIds":["e14"]}],"exceptions":[{"text":"(a) Articles exclusively for industrial or agricultural use, or exclusively for use in the open air, provided that no plasticised material comes into contact with human mucous membranes or into prolonged contact with human skin. Prolonged contact means continuous contact of more than 10 minutes, or intermittent contact over a period of 30 minutes, per day.","evidenceIds":["e2","e14"]},{"text":"(b) Aircraft placed on the market before 7 January 2024, and articles, whenever placed on the market, exclusively for the maintenance or repair of those aircraft where essential for safety and airworthiness.","evidenceIds":["e5"]},{"text":"(c) Motor vehicles within Directive 2007/46/EC placed on the market before 7 January 2024, and articles, whenever placed on the market, exclusively for the maintenance or repair of those vehicles where they cannot function as intended without them.","evidenceIds":["e6"]},{"text":"(d) Articles placed on the market before 7 July 2020.","evidenceIds":["e7"]},{"text":"(e) Measuring devices for laboratory use, or parts of them.","evidenceIds":["e8"]},{"text":"(f) Food contact materials and articles within Regulation (EC) No 1935/2004 or Commission Regulation (EU) No 10/2011.","evidenceIds":["e9"]},{"text":"(g) Medical devices within Directives 90/385/EEC, 93/42/EEC or 98/79/EC, or parts of them.","evidenceIds":["e10"]},{"text":"(h) Electrical and electronic equipment within Directive 2011/65/EU.","evidenceIds":["e11"]},{"text":"(i) Immediate packaging of medicinal products within Regulation (EC) No 726/2004, Directive 2001/82/EC or Directive 2001/83/EC.","evidenceIds":["e12"]},{"text":"(j) Toys and childcare articles covered by point 1 or 2, which have their own rules.","evidenceIds":["e13"]}],"timing":[{"text":"The ban applies after 7 July 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"0.1% or more by weight of the plasticised material in the article, for each phthalate alone or for any combination.","evidenceIds":["e1"]}],"limitations":["Entry 51 points 3 to 5. Construction work by professionals is not in itself 'exclusively industrial use'; the entry does not define that term. Definition records: lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105 (plasticised material) and lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110 (prolonged skin contact). Points 1 and 2 on toys and childcare articles are not stated here. The directives and regulations named in the exceptions were not read; some may have been replaced.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-39007810-0ec8-49e0-8d74-79bdc1754754

- inputSha256: `9a3b400422c846a5e5c0099ba4111fc8063a2b671c04386d3658119142d980d0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (context), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-39007810-0ec8-49e0-8d74-79bdc1754754","kind":"obligation","title":"REACH Annex XVII entry 63(18): suppliers must mark PVC articles containing recovered rigid PVC with 0.1% lead or more before placing them on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”."}],"actor":{"text":"Suppliers of PVC articles containing recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"Must ensure that the articles are visibly, legibly and indelibly marked with the text 'Bevat ≥ 0,1 gewichtsprocent aan lood' (contains 0.1% or more lead by weight).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The lead content is 0.1% or more by weight of the PVC material of the article, not of the recovered part only.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where the marking cannot be put on the article because of its nature, it must be put on the packaging of the article.","evidenceIds":["e2"]}],"timing":[{"text":"Before the articles are placed on the market.","evidenceIds":["e1"]}],"quantities":[{"text":"Marking threshold: lead content of 0.1% or more by weight of the PVC material.","evidenceIds":["e1"]}],"limitations":["Entry 63 point 18, marking paragraph. The marking does not show that the article qualifies for the point 18 derogation; its categories, the limit of less than 1.5% lead in the recovered rigid PVC and its other conditions are in record lk-93cd9fdc-3c88-4194-94a9-49968c8e5098. The marking text is quoted from the Dutch version; which language Belgium requires was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-47134f61-ecf3-4f82-97c0-7e12309605a3

- inputSha256: `51724e0556d48db00d3603cb6c3ba75b047023ff16bc8f077e05b0cbc4c7f57e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (context), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47134f61-ecf3-4f82-97c0-7e12309605a3","kind":"obligation","title":"REACH Annex XVII entry 63(18): suppliers must give enforcement authorities, on request, evidence that PVC claimed as recovered is recovered","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven."}],"actor":{"text":"Suppliers of PVC articles containing recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"Must submit to the national enforcement authorities, on their request, documentary evidence substantiating the claim that the PVC in the articles is recovered.","evidenceIds":["e1"]},"conditions":[{"text":"PVC articles produced in the Union: certificates proving traceability and recycled content, such as those developed under EN 15343:2007 or equivalent recognised standards, may be used to substantiate the claim. This is an option, not the only permitted evidence.","evidenceIds":["e3"]},{"text":"Imported articles: the claim must be accompanied by a certificate issued by an independent third party that gives equivalent proof of traceability and recycled content.","evidenceIds":["e2"]}],"timing":[{"text":"On request of the national enforcement authorities.","evidenceIds":["e1"]}],"limitations":["Entry 63 point 18, evidence paragraph. The duty rests on the supplier; it is not a general certification duty for contractors who buy or install the articles. EN 15343:2007 is not archived and was not read. The Belgian enforcement authority was not identified. The text sets no period for answering a request.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-93cd9fdc-3c88-4194-94a9-49968c8e5098

- inputSha256: `033476e147e439e4fda8958d062260a4f5e5a911b6bfc3f8669033e4d33cf288`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context), eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93cd9fdc-3c88-4194-94a9-49968c8e5098","kind":"exception","title":"REACH Annex XVII entry 63(18): until 28 May 2033 the lead limit for PVC does not apply to six categories of articles with recovered rigid PVC containing less than 1.5% lead","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig."}],"actor":{"text":"Anyone placing on the market or using lead in PVC articles that contain recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"The point 15 restriction (0.1% lead or more in PVC articles) does not apply to an article in one of the six categories (a) to (f) when the lead concentration is below 1.5% by weight of the recovered rigid PVC.","evidenceIds":["e1"]},"conditions":[{"text":"(a) Profiles and sheets for exterior applications in buildings and civil engineering works, excluding decks and terraces.","evidenceIds":["e2"]},{"text":"(b) Profiles and sheets for decks and terraces, provided that the recovered PVC is used in a middle layer and is entirely covered with a layer of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e4"]},{"text":"(c) Profiles and sheets for use in concealed spaces or voids in buildings and civil engineering works, where they are inaccessible during normal use, maintenance excluded, for example cable ducts.","evidenceIds":["e3","e5"]},{"text":"(d) Profiles and sheets for interior building applications, provided that the entire surface facing the occupied areas of the building after installation is made of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e6"]},{"text":"(e) Multi-layer pipes, excluding pipes for drinking water, provided that the recovered PVC is used in a middle layer and is entirely covered with a layer of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e7"]},{"text":"(f) Fittings, excluding fittings for drinking water pipes.","evidenceIds":["e8"]},{"text":"The 1.5% limit applies to all categories, together with the conditions of the category. One category is enough.","evidenceIds":["e1"]},{"text":"From 28 May 2026, rigid PVC recovered from articles of categories (a) to (d) may be used only to produce new articles of any of those categories.","evidenceIds":["e9"]}],"timing":[{"text":"The derogation applies up to and including 28 May 2033.","evidenceIds":["e1"]},{"text":"The rule on reuse of PVC recovered from categories (a) to (d) applies from 28 May 2026.","evidenceIds":["e9"]},{"text":"The Commission reviews point 18 by 28 May 2028 and amends it if necessary.","evidenceIds":["e10"]}],"quantities":[{"text":"Lead concentration strictly below 1.5% by weight of the recovered rigid PVC.","evidenceIds":["e1"]},{"text":"Covering layers and room-facing surfaces under (b), (d) and (e): lead concentration strictly below 0.1% by weight.","evidenceIds":["e4","e6","e7"]}],"limitations":["Entry 63 point 18. Not a general exemption for recycled PVC: flexible PVC and other articles are outside it. Suppliers also have separate duties of marking (record lk-39007810-0ec8-49e0-8d74-79bdc1754754) and evidence (record lk-47134f61-ecf3-4f82-97c0-7e12309605a3). The point 15 restriction is in record lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b; cadmium in PVC is governed separately by entry 23.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89

- inputSha256: `780a7213cacfaf3772021c54dad435c00bcd30415e8d387a86903420b882abb2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (context), eu-reach-regulation-1907-2006/p-764b50121dafc3ed5ad913f1 (cited), eu-reach-regulation-1907-2006/p-fd0e6f24dc1ff558896b13ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89","kind":"exception","title":"REACH Annex XVII entry 68(5)(iv): until 4 July 2025, C9-C14 PFCA firefighting foam already in installed systems could still be used under four conditions (expired)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021."}],"actor":{"text":"Users of firefighting foam containing C9-C14 PFCAs, their salts or related substances that was already in installed systems.","evidenceIds":["e1","e2"]},"action":{"text":"Could continue to use the foam for liquid fuel vapour suppression and liquid fuel fires (Class B) up to and including 4 July 2025 when all conditions were met. The derogation has expired and gives no current permission.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The foam was already in installed systems, mobile or fixed, for liquid fuel vapour suppression and liquid fuel fires (Class B).","evidenceIds":["e2"]},{"text":"The foam was not used for training.","evidenceIds":["e3"]},{"text":"The foam was not used for testing unless all releases were contained.","evidenceIds":["e4"]},{"text":"From 1 January 2023, use was allowed only at sites where all releases could be contained.","evidenceIds":["e5"]},{"text":"Foam stockpiles were managed in accordance with Article 5 of Regulation (EU) 2019/1021.","evidenceIds":["e6"]}],"timing":[{"text":"The derogation applied up to and including 4 July 2025.","evidenceIds":["e1"]},{"text":"The site containment condition applied from 1 January 2023.","evidenceIds":["e5"]}],"limitations":["Entry 68 point 5(iv), historical derogation from the use ban of point 2. The conditions also cover foam that may contain these substances. Regulation (EU) 2019/1021 on persistent organic pollutants is not archived, so the content of its Article 5 was not read. Entry 82 on PFAS in firefighting foam and the persistent organic pollutants rules apply separately.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b

- inputSha256: `144c802c0e886dfb725630d52b132f5aac6bfd017cadea7f837e3677012d7f83`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context), eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b","kind":"prohibition","title":"REACH Annex XVII entry 63(15): lead may not be used in, or placed on the market in, PVC articles at 0.1% or more by weight, subject to points 17 to 20","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Punt 15 is van toepassing met ingang van 29 november 2024."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"19. Bij wijze van afwijking is punt 15 niet van toepassing op:\na) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;\nb) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;\nc) voorwerpen binnen de werkingssfeer van:\ni) Verordening (EG) nr. 1935/2004;\nii) Richtlijn 2011/65/EU;\niii) Richtlijn 94/62/EG;\niv) Richtlijn 2009/48/EG."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht."}],"actor":{"text":"Anyone placing on the market or using lead in articles made from polymers or copolymers of vinyl chloride (PVC).","evidenceIds":["e1"]},"action":{"text":"May not place lead on the market or use it in PVC articles when the lead concentration is 0.1% or more by weight of the PVC material, unless an exception in points 17 to 20 applies.","evidenceIds":["e1"]},"conditions":[{"text":"The article is made from polymers or copolymers of vinyl chloride (PVC).","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 17, expired: PVC articles containing recovered flexible PVC were exempt up to and including 28 May 2025.","evidenceIds":["e3"]},{"text":"Point 18: up to and including 28 May 2033, listed PVC articles containing recovered rigid PVC with less than 1.5% lead by weight of that recovered PVC. The categories and conditions are in record lk-93cd9fdc-3c88-4194-94a9-49968c8e5098.","evidenceIds":["e4"]},{"text":"Point 19(a): PVC-silica separators in lead-acid batteries, up to and including 28 May 2033.","evidenceIds":["e5"]},{"text":"Point 19(b): articles covered by point 1, in accordance with points 2 to 5, and by point 7, in accordance with points 8 and 10.","evidenceIds":["e5"]},{"text":"Point 19(c): articles within Regulation (EC) No 1935/2004, Directive 2011/65/EU, Directive 94/62/EC or Directive 2009/48/EC.","evidenceIds":["e5"]},{"text":"Point 20: PVC articles placed on the market up to and including 28 November 2024.","evidenceIds":["e6"]}],"timing":[{"text":"Point 15 applies from 29 November 2024.","evidenceIds":["e2"]}],"quantities":[{"text":"0.1% lead or more by weight of the PVC material.","evidenceIds":["e1"]}],"limitations":["Entry 63 points 15 to 20. The scopes of the acts named in point 19(c) were not read. Other points of entry 63 and the separate cadmium restriction in entry 23 are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-fa24e709-8a7b-4c75-81b1-67f301e39be4

- inputSha256: `706e054bf31e1906bf486ef049db25a2734aab8eac95c605b2f149a3119f636c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-849977615451b4d27b3eb68d (context), eu-reach-regulation-1907-2006/p-89839e4a77ceaea6c07e64e6 (cited), eu-reach-regulation-1907-2006/p-0f63a696e13edbd75bad9733 (cited), eu-reach-regulation-1907-2006/p-f2bc2a893a5cdad158f2fcfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fa24e709-8a7b-4c75-81b1-67f301e39be4","kind":"prohibition","title":"REACH Annex XVII entry 46(1): nonylphenol and its ethoxylates may not be placed on the market or used at 0.1% or more for industrial and institutional cleaning, with two exceptions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"industriële en institutionele reiniging, behalve:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-89839e4a77ceaea6c07e64e6","quote":"46.\na) Nonylfenol\nC6H4(OH)C9H19\nb) Nonylfenolethoxylaten\n(C2H4O)nC15H24O"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f63a696e13edbd75bad9733","quote":"2. huishoudelijke reiniging;"}],"actor":{"text":"Anyone placing on the market or using nonylphenol or nonylphenol ethoxylates for industrial or institutional cleaning.","evidenceIds":["e1","e2","e5"]},"action":{"text":"May not place these substances on the market or use them, as substances or in mixtures at 0.1% or more by weight, for industrial and institutional cleaning.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The substance is nonylphenol, C6H4(OH)C9H19, or a nonylphenol ethoxylate, (C2H4O)nC15H24O.","evidenceIds":["e5"]},{"text":"The use is industrial or institutional cleaning. Domestic cleaning is listed separately in point 2 and has no exception there.","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Controlled closed dry cleaning systems where the washing liquid is recycled or incinerated.","evidenceIds":["e4"]},{"text":"OR cleaning systems with special treatment where the washing liquid is recycled or incinerated.","evidenceIds":["e3"]}],"quantities":[{"text":"0.1% or more by weight.","evidenceIds":["e1"]}],"limitations":["Entry 46 point 1. Either exception is enough, but there is no general exemption for professional site cleaners: ordinary cleaning without such a system is not excepted. The other listed uses (points 2 to 9) and entry 46bis on textile articles are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-cd16825060481468011b4882 (cited by lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd)

```text
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt voor het behandelen van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
2. In afwijking van punt 1:
a) mogen de genoemde stoffen en mengsels worden gebruikt voor de behandeling van hout in industriële installaties of door professionele gebruikers op wie de wetgeving van de Gemeenschap inzake de bescherming van werknemers van toepassing is, maar alleen voor herbehandeling in situ, indien zij
i) benzo[a]pyreen in een concentratie van minder dan 50 mg/kg (0,005 gewichtsprocent), en
ii) met water extraheerbare fenolen in een concentratie van minder dan 3 gewichtsprocent bevatten.
Deze stoffen en mengsels die voor de behandeling van hout in industriële installaties of door professionele gebruikers worden gebruikt,
— mogen uitsluitend in verpakkingen van 20 l of meer in de handel worden gebracht;
— mogen niet aan consumenten worden verkocht.
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties of voor behandeling door professionele gebruikers”;
b) mag hout dat overeenkomstig punt a) in industriële installaties of door professionele gebruikers is behandeld en dat voor het eerst in de handel wordt gebracht of in situ wordt herbehandeld, uitsluitend door professionele gebruikers en in industriële toepassingen worden gebruikt, bijvoorbeeld voor spoorwegen, bij de transmissie van elektriciteit en telecommunicatie, voor omheiningen, voor agrarische doeleinden (bv. palen ter ondersteuning van bomen) en in haveninstallaties en waterwegen;
c) is het verbod op het in de handel brengen van punt 1 niet van toepassing op hout dat vóór 31 december 2002 met de onder a) tot en met i) genoemde stoffen is behandeld, indien dit hout als tweedehands product voor hergebruik in de handel wordt gebracht.
3. Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:
— binnen gebouwen, ongeacht de bestemming ervan;
— in speelgoed;
— op speelplaatsen;
— in parken, tuinen en andere voorzieningen voor recreatie en vrijetijdsbesteding buitenshuis, indien het gevaar bestaat dat dit hout regelmatig met de huid in aanraking komt;
— voor de vervaardiging van tuinmeubilair, zoals picknicktafels;
— voor de vervaardiging, het gebruik en de hernieuwde behandeling van:
—
```

### eu-reach-regulation-1907-2006 p-6ec2dc71fcd97e1bf8642e87 (context by lk-0b0250b1-8298-4fe6-9f62-83a750c9d4cd)

```text
— kweekbakken;
— verpakkingen die in aanraking kunnen komen met voor menselijke en/of dierlijke voeding bestemde onbewerkte producten, tussenproducten of eindproducten;
— ander materiaal dat de hierboven genoemde voorwerpen kan verontreinigen.
32. Chloroform
CAS-nr. 67-66-3
EG-nr. 200-663-8
34. 1,1,2-Trichloorethaan
CAS-nr. 79-00-5
EG-nr. 201-166-9
35. 1,1,2,2-Tetrachloorethaan
CAS-nr. 79-34-5
EG-nr. 201-197-8
36. 1,1,1,2-Tetrachloorethaan
CAS-nr. 630-20-6
37. Pentachloorethaan
CAS-nr. 76-01-7
EG-nr. 200-925-1
38. 1,1-Dichlooretheen
CAS-nr. 75-35-4
EG-nr. 200-864-0
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

### eu-reach-regulation-1907-2006 p-877766a5e384e0be0e108368 (cited by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
EG-nr. 203-806-2
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van contactlijmen op basis van neopreen in een verpakking van meer dan 350 g die bestemd zijn voor levering aan het grote publiek.
2. Contactlijmen op basis van neopreen die cyclohexaan bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op contactlijmen op basis van neopreen die cyclohexaan bevatten in een concentratie van 0,1 gewichtsprocent of meer en na 27 december 2010 in de handel worden gebracht voor levering aan het grote publiek, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„— Dit product mag niet worden gebruikt bij slechte ventilatie.
— Dit product mag niet worden gebruikt voor het leggen van vloerbedekking”.
58. Ammoniumnitraat (AN)
CAS-nr. 6484-52-2
EG-nr. 229-347-8
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als stof of in mengsels die meer dan 28 gewichtsprocent stikstof in verhouding tot het ammoniumnitraat bevatten, voor gebruik als vaste, enkelvoudige of samengestelde meststof, tenzij de meststof voldoet aan de technische bepalingen voor meststoffen op basis van ammoniumnitraat en met een hoog stikstofgehalte zoals vastgesteld in bijlage III bij Verordening (EG) nr. 2003/2003 van het Europees Parlement en de Raad inzake meststoffen (*10). ►M54 ◄
▼M6
59. Dichloormethaan
CAS-nr. 75-09-2
EG-nr.: 200-838-9
1. Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:
a) voor het eerst op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2010;
b) op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2011;
c) door beroepsmatige gebruikers worden gebruikt na 6 juni 2012.
Voor de toepassing van deze vermelding wordt verstaan onder:
i) „beroepsmatige gebruiker”: iedere natuurlijke of rechtspersoon, met inbegrip van werknemers en zelfstandigen, die in het kader van zijn beroepsactiviteit buiten een industriële installatie verf afbijt;
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (cited by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf.
2. In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan.
De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.
Een van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken.
De Commissie stelt een lijst op van de lidstaten die van de afwijking van dit punt gebruik hebben gemaakt, en maakt deze via internet bekend.
3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:
a) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;
b) gebruik van deugdelijke ventilatie;
c) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen.
Werkgevers en zelfstandigen gebruiken bij voorkeur in plaats van dichloormethaan een chemische stof of procedé die/dat bij de desbetreffende gebruiksomstandigheden geen of een lager risico voor de veiligheid en gezondheid van de werknemer oplevert.
De beroepsmatige gebruiker past alle relevante veiligheidsmaatregelen toe, met inbegrip van het gebruik van persoonlijke beschermingsmiddelen.
4. Onverminderd andere communautaire wetgeving inzake de bescherming van werknemers mogen dichloormethaanhoudende verfafbijtmiddelen in een concentratie van 0,1 gewichtsprocent of meer slechts in industriële installaties worden gebruikt als ten minste aan de volgende voorwaarden wordt voldaan:
a) doeltreffende ventilatie in alle werkruimten, met name bij de natte behandeling en het drogen van de behandelde voorwerpen: plaatselijke afvoerventilatie bij afbijtbaden, aangevuld met geforceerde ventilatie in die ruimten teneinde de blootstelling tot een minimum te beperken en voor zover technisch mogelijk de desbetreffende grenswaarden voor beroepsmatige blootstelling na te leven;
b) getroffen maatregelen om verdamping uit afbijtbaden tot een minimum te beperken, waaronder: deksels waarmee de afbijtbaden afgedekt zijn, behalve tijdens het inbrengen en uithalen van de voorwerpen; passende voorzorgen voor het inbrengen en uithalen; en spoelbaden met water of pekel om overmaat oplosmiddel na het uithalen te verwijderen;
c) getroffen maatregelen om veilig met dichloormethaan om te gaan, waaronder: pompen en leidingen om het verfafbijtmiddel in de baden te brengen en te verwijderen; en passende voorzorgen om op een veilige manier de baden schoon te maken en het bezinksel te verwijderen;
d) persoonlijke beschermingsmiddelen die voldoen aan Richtlijn 89/686/EEG, waaronder: deugdelijke beschermingshandschoenen, veiligheidsbrillen en beschermende kleding; en deugdelijke ademhalingsbeschermingsapparatuur indien de grenswaarden voor beroepsmatige blootstelling niet op andere wijze kunnen worden nageleefd;
e) goede informatie, instructie en training voor het gebruik van deze apparatuur voor de gebruikers.
5. Onverminderd andere communautaire bepalingen betreffende de indeling, de etikettering en de verpakking van stoffen en mengsels moet op de verpakking van verfafbijtmiddelen die dichloormethaan in een concentratie van 0,1 gewichtsprocent of meer bevatten, uiterlijk 6 december 2011 zichtbaar, duidelijk leesbaar en onuitwisbaar de volgende vermelding worden aangebracht:
„Uitsluitend bestemd voor industrieel gebruik en voor beroepsmatige gebruikers die erkend zijn in bepaalde lidstaten van de Europese Unie — Vergewis u ervan of gebruik toegestaan is.”
▼M12
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (context by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

### eu-reach-regulation-1907-2006 p-0f63a696e13edbd75bad9733 (cited by lk-272f6b8c-fb0e-49db-98bb-3d47950cb091, lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
2. huishoudelijke reiniging;
3. textiel- en leerbewerking, behalve:
— bewerking zonder lozing in afvalwater;
— bewerking in systemen waarbij de organische fractie in een speciale behandeling volledig uit het proceswater wordt verwijderd vóór het afvalwater biologisch wordt behandeld (ontvetting van schapenvachten);
4. emulgatoren in speendippers voor landbouwgebruik;
5. metaalbewerking, behalve:
in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
6. vervaardiging van pulp en papier;
7. cosmetische producten;
8. andere persoonlijke verzorgingsproducten, behalve:
spermiciden;
9. co-formulanten in gewasbeschermingsmiddelen en biociden. In het geval van vóór 17 juli 2003 verleende nationale toelatingen voor gewasbeschermingsmiddelen of biociden die nonylfenolethoxylaten als co-formulant bevatten, geldt deze beperking echter pas vanaf het verstrijken van de toelating.
▼M34
46 bis. Nonylfenolethoxylaten (NPE)
(C2H4O)nC15H24O
1. Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel.
2. Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd.
3. Voor de toepassing van de punten 1 en 2, wordt onder „textielartikel” verstaan elk af te werken, half afgewerkt en afgewerkt product dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, of enig ander product dat een onderdeel bevat dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, waaronder producten zoals kleding, accessoires, interieurtextiel, vezels, garens, weefsels en breiwerk.
▼M5
47. Chroom(VI)verbindingen
```

### eu-reach-regulation-1907-2006 p-f2bc2a893a5cdad158f2fcfe (cited by lk-272f6b8c-fb0e-49db-98bb-3d47950cb091, lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
1. Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt.
2. Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels.
3. De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat. ►M21
4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan. ◄ ►M25
5. Lederwaren die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van het leer.
6. Voorwerpen met leren onderdelen die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van dat leren onderdeel.
7. De punten 5 en 6 zijn niet van toepassing op het in de handel brengen van tweedehandsvoorwerpen die voor 1 mei 2015 in eindgebruik waren in de Unie. ◄
48. Tolueen
CAS-nr. 108-88-3
EG-nr. 203-625-9
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer, indien de stof of het mengsel wordt gebruikt in kleefstoffen of spuitverf die bestemd zijn voor levering aan het grote publiek.
49. Trichloorbenzeen
CAS-nr. 120-82-1
EG-nr. 204-428-0
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor alle toepassingen behalve:
— als tussenproduct in syntheses, of
— als procesoplosmiddel in gesloten chemische toepassingen voor chloreerreacties, of
— bij de vervaardiging van 1,3,5-triamino-2,4,6-trinitrobenzeen (TATB).
50. Polycyclische aromatische koolwaterstoffen (pak’s):
a) benzo[a]pyreen (BaP)
```

### eu-reach-regulation-1907-2006 p-ddff64ab5f22c70599bf65e7 (context by lk-272f6b8c-fb0e-49db-98bb-3d47950cb091)

```text
CAS-nr. 50-32-8
b) benzo[e]pyreen (BeP)
CAS-nr. 192-97-2
c) benzo[a]antraceen (BaA)
CAS-nr. 56-55-3
d) chryseen (CHR)
CAS-nr. 218-01-9
e) benzo[b]fluorantheen (BbFA)
CAS-nr. 205-99-2
f) benzo[j]fluorantheen (BjFA)
CAS-nr. 205-82-3
g) benzo[k]fluorantheen (BkFA)
CAS-nr. 207-08-9
h) dibenzo[a,h]antraceen (DBahA)
CAS-nr. 53-70-3
1. Procesoliën voor rubberverwerking mogen vanaf 1 januari 2010 niet in de handel gebracht en voor de productie van banden of delen van banden gebruikt worden indien zij:
— meer dan 1 mg/kg (0,0001 gewichtsprocent) BaP of
— meer dan 10 mg/kg (0,001 gewichtsprocent) van alle hier vermelde pak’s tezamen bevatten.
De norm EN 16143:2013 (Aardolieproducten — bepaling van het gehalte van benzo(a)pyreen (BaP) en geselecteerde polycyclische aromatische koolwaterstoffen (PAK's) in procesoliën — procedure met dubbele LC-reiniging en GC/MS-analyse) wordt gebruikt als testmethode om naleving van de in de eerste alinea vermelde limieten aan te tonen.
Tot 23 september 2016 wordt aan de in de eerste alinea vermelde maximumgehalten geacht te zijn voldaan als het PCA-extract minder dan 3 gewichtsprocent bedraagt, gemeten volgens norm IP 346:1998 van het Institute of Petroleum (Bepaling van polycyclische aromaten (PCA) in ongebruikte smeeroliën en asfalteenvrije petroleumfracties — dimethylsulfoxide-extractie met brekingsindexmeting), mits de naleving van de limieten voor BaP en de in de lijst vermelde PAK's alsmede de correlatie tussen de meetwaarden en het PCA-extract om de zes maanden of, als dit eerder is, na elke belangrijke operationele verandering, door de fabrikant of importeur worden gemeten.
```

### eu-reach-regulation-1907-2006 p-fd04057003a78fa3aff8ee95 (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
k) Chryseen, CAS-nr. 218-01-9, EG-nr. 205-923-4
l) Dibenzo[a,h]antraceen, CAS-nr. 53-70-3, EG-nr. 200-181-8
m) Fluorantheen, CAS-nr. 206-44-0, EG-nr. 205-912-4
n) Fluoreen, CAS-nr. 86-73-7, EG-nr. 201-695-5
o) Indeno[1,2,3cd]pyreen, CAS-nr. 193-39-5, EG-nr. 205-893-2
p) Naftaleen, CAS-nr. 91-20-3, EG-nr. 202-049-5
q) Fenantreen, CAS-nr. 85-01-8, EG-nr. 201-581-5
r) Pyreen, CAS-nr. 129-00-0, EG-nr. 204-927-3
Mogen niet in de handel worden gebracht, op zichzelf of als bestanddelen van andere stoffen, in kleiduiven voor schieten vanaf 22 april 2026 indien zij meer dan 50 mg/kg (0,005 % drooggewicht van de kleiduif) van de som van alle in de lijst opgenomen pak’s bevatten.
▼M52
51.
Bis(2-ethylhexyl)ftalaat (DEHP)
CAS-nr. 117-81-7
EG-nr. 204-211-0
Dibutylftalaat (DBP)
CAS-nr. 84-74-2
EG-nr. 201-557-4
Benzylbutylftalaat (bbp)
CAS-nr. 85-68-7
EG-nr. 201-622-7
```

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
Diisobutylftalaat (DIBP)
CAS-nr. 84-69-5
EG-nr. 201-553-2
1. Mogen niet worden gebruikt als stof of in mengsels, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed en kinderverzorgingsartikelen.
2. Mogen niet in de handel worden gebracht in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in een combinatie van de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
Daarnaast mag DIBP ook niet in de handel worden gebracht na 7 juli 2020 in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in combinatie met de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
3. Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp.
4. Punt 3 is niet van toepassing op:
a) voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;
b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;
c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;
d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;
e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;
f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);
g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;
h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;
i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;
j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2.
5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:
a)„weekgemaakt materiaal”:
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-5893554e8767b045ca3c0937 (context by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
11. Op partijen granulaat dat of mulch die voor gebruik als instrooimateriaal voor kunstgrasvelden of in losse vorm voor speelplaatsen of in sporttoepassingen in de handel wordt gebracht, wordt een uniek identificatienummer aangebracht.
12. De punten 9, 10 en 11 zijn van toepassing met ingang van 10 augustus 2022.
13. Granulaat dat of mulch die op 9 augustus 2022 in de Unie in gebruik is als instrooimateriaal in kunstgrasvelden of in losse vorm op speelplaatsen of in sporttoepassingen, mag blijven liggen en ter plaatse met hetzelfde doel blijven worden gebruikt.
14. Voor de toepassing van de punten 9 tot en met 13 wordt verstaan onder:
a) “granulaat”: mengsels van vaste deeltjes van 1 tot 4 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeer materiaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
b) “mulch”: mengsels van vaste deeltjes in de vorm van schilfers met een lengte van 4 tot en met 130 mm en een breedte van 10 tot en met 15 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeermateriaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
c) “instrooimateriaal voor kunstgrasvelden”: granulaat dat in kunstgrasvelden wordt gebruikt om de sporttechnische kenmerken van het kunstgras te verbeteren;
d) “gebruik in losse vorm voor speelplaatsen of in sporttoepassingen”: elk gebruik van granulaat of mulch in losse vorm op speelplaatsen of voor andere sportdoeleinden dan als instrooimateriaal voor kunstgrasvelden. ◄
▼M80
50 bis. Polycyclische aromatische koolwaterstoffen (pak’s)
a) Acenafteen, CAS-nr. 83-32-9, EG-nr. 201-469-6
b) Acenaftyleen, CAS-nr. 208-96-8, EG-nr. 205-917-1
c) Antraceen, CAS-nr. 120-12-7, EG-nr. 204-371-1
d) Benzo[a]antraceen, CAS-nr. 56-55-3, EG-nr. 200-280-6
e) Benzo[a]pyreen, CAS-nr. 50-32-8, EG-nr. 200-028-5 (Benzo[def]chryseen)
f) Benzo[b]fluorantheen, CAS-nr. 205-99-2, EG-nr. 205-911-9 (Benzo[e]acefenantryleen)
g) Benzo[e]pyreen, CAS-nr. 192-97-2, EG-nr. 205-892-7
h) Benzo[ghi]peryleen, CAS-nr. 191-24-2, EG-nr. 205-883-8
i) Benzo[j]fluorantheen, CAS-nr. 205-82-3, EG-nr. 205-910-3
j) Benzo[k]fluorantheen, CAS-nr. 207-08-9, EG-nr. 205-916-6
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (context by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited by lk-39007810-0ec8-49e0-8d74-79bdc1754754, lk-47134f61-ecf3-4f82-97c0-7e12309605a3, lk-93cd9fdc-3c88-4194-94a9-49968c8e5098, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited by lk-39007810-0ec8-49e0-8d74-79bdc1754754, lk-47134f61-ecf3-4f82-97c0-7e12309605a3, lk-93cd9fdc-3c88-4194-94a9-49968c8e5098, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);
d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen.
Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”. Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is. Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven. Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont.
Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig.
19. Bij wijze van afwijking is punt 15 niet van toepassing op:
a) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;
b) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;
c) voorwerpen binnen de werkingssfeer van:
i) Verordening (EG) nr. 1935/2004;
ii) Richtlijn 2011/65/EU;
iii) Richtlijn 94/62/EG;
iv) Richtlijn 2009/48/EG.
20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht. ◄
▼M27
64. 1,4-Dichloorbenzeen
CAS-nr. 106-46-7
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context by lk-39007810-0ec8-49e0-8d74-79bdc1754754, lk-47134f61-ecf3-4f82-97c0-7e12309605a3, lk-93cd9fdc-3c88-4194-94a9-49968c8e5098, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
```

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context by lk-93cd9fdc-3c88-4194-94a9-49968c8e5098, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
h. de punten van pennen en potloden;
i. religieuze artikelen;
j. draagbare zinkkoolstofbatterijen en knoopcelbatterijen;
k. artikelen binnen de werkingssfeer van:
i) Richtlijn 94/62/EG;
ii) Verordening (EG) nr. 1935/2004;
iii) Richtlijn 2009/48/EG van het Europees Parlement en de Raad (*15);
iv) Richtlijn 2011/65/EU van het Europees Parlement en de Raad (*16).
9. De Commissie evalueert uiterlijk op 1 juli 2019 punten 7 en 8 e), f), i) en j) van deze vermelding opnieuw in het licht van nieuwe wetenschappelijke gegevens, met inbegrip van de beschikbaarheid van alternatieven en de migratie van lood van de in artikel 7 bedoelde artikelen en de voorschriften betreffende de duurzaamheid van coating, en past deze vermelding dienovereenkomstig aan, indien nodig.
10. Bij wijze van uitzondering is punt 7 niet van toepassing op artikelen die voor de eerste maal in de handel worden gebracht vóór 1 juni 2016. ◄ ►M63
11. Na 15 februari 2023 is het in watergebieden of op 100 meter of minder van watergebieden verwijderd verboden om:
a) hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent af te vuren;
b) tijdens het schieten in watergebieden of als onderdeel van het gaan schieten in watergebieden dergelijke hagel bij zich te hebben.
Voor de toepassing van de eerste alinea geldt dat:
a) onder “op 100 meter of minder van watergebieden verwijderd” wordt verstaan: op een afstand van maximaal 100 meter van een willekeurig punt aan de buitengrens van een watergebied;
b) onder “schieten in watergebied” wordt verstaan: een schietactiviteit in watergebieden of op 100 meter of minder van watergebieden verwijderd;
c) indien een persoon in watergebieden of op 100 meter of minder van watergebieden verwijderd tijdens het schieten of als onderdeel van het gaan schieten wordt aangetroffen met hagel bij zich, wordt die schietactiviteit gezien als schieten in watergebied, tenzij die persoon kan aantonen dat het om andere soort schietactiviteit gaat.
De in de eerste alinea neergelegde beperking is niet van toepassing in een lidstaat indien die lidstaat de Commissie overeenkomstig lid 12 in kennis stelt van zijn voornemen om van de bij dat lid toegestane optie gebruik te maken.
12. Indien in totaal minstens 20 % van het grondgebied van een lidstaat, exclusief de territoriale wateren, watergebieden zijn, kan die lidstaat, in plaats van de in de eerste alinea van lid 11 neergelegde beperking, vanaf 15 februari 2024 de volgende handelingen verbieden:
a) het in de handel brengen van hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent;
```

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (context by lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89)

```text
Mag na 2 januari 2020 niet in de handel worden gebracht in thermisch papier in concentraties gelijk aan of groter dan 0,02 gewichtsprocent.
▼M61 —————
▼M66
68. Lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14-PFCA’s),
met inbegrip van zouten daarvan en alle combinaties van deze producten.
Aan C9-C14-PFCA verwante stoffen die een rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 8, 9, 10, 11, 12 of 13, met inbegrip van de zouten en alle combinaties daarvan.
Aan C9-C14-PFCA verwante stoffen die geen rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 9, 10, 11, 12, 13 of 14, als een van de structurele elementen, met inbegrip van de zouten en alle combinaties daarvan.
De volgende stoffen zijn van deze omschrijving uitgesloten:
— CnF2n+1-X, waarbij X = F, Cl, of Br
— waarbij n = 9, 10, 11, 12, 13 of 14, met inbegrip van combinaties daarvan;
— CnF2n+1-C(= O)OX' waarbij n> 13 en X' = elke groep, met inbegrip van zouten.
______________________________
1. Mogen vanaf 25 februari 2023 niet worden vervaardigd of in de handel worden gebracht als stoffen als zodanig.
2. Mogen vanaf 25 februari 2023 niet worden gebruikt of in de handel worden gebracht in:
a) een andere stof, als bestanddeel;
b) een mengsel;
c) een voorwerp,
tenzij de concentratie in de stof, het mengsel of het voorwerp lager is dan 25 ppb voor de som van C9-C14-PFCA’s en zouten daarvan of 260 ppb voor de som van aanverwante stoffen.
3. In afwijking van punt 2 bedraagt de maximumconcentratie 10 ppm voor de som van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen, wanneer zij aanwezig zijn in een stof die als een vervoerd geïsoleerd tussenproduct wordt gebruikt, mits aan de voorwaarden van artikel 18, lid 4, punten a) tot en met f), van deze verordening is voldaan voor de vervaardiging van fluorchemicaliën met een perfluorkoolstofketen van ten hoogste zes atomen. De Commissie evalueert deze maximumconcentratie uiterlijk op 25 augustus 2023.
4. Punt 2 is van toepassing vanaf 4 juli 2023 op:
```

### eu-reach-regulation-1907-2006 p-764b50121dafc3ed5ad913f1 (cited by lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89)

```text
i) olie- en waterafstotend textiel voor de bescherming van werknemers tegen gevaarlijke vloeistoffen die risico’s voor hun gezondheid en veiligheid inhouden;
ii) vervaardiging van polytetrafluorethyleen (PTFE) en polyvinylideenfluoride (PVDF) voor de vervaardiging van:
— hoogwaardige, corrosiebestendige en gasfiltermembranen, waterfiltermembranen en membranen voor medisch textiel,
— warmtewisselaar op basis van industriële afvalstoffen,
— industriële afdichtingsmiddelen die het weglekken van vluchtige organische stoffen en PM2.5-deeltjes kunnen voorkomen.
5. In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:
i) fotolithografische of etsprocessen bij de vervaardiging van halfgeleiders;
ii) fotografische coatings voor films;
iii) invasieve en implanteerbare medische hulpmiddelen;
iv) blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;
— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;
— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021.
6. Punt 2, c), is niet van toepassing op voorwerpen die vóór 25 februari 2023 in de handel worden gebracht.
7. Punt 2 is niet van toepassing op het coaten van bussen voor dosisinhalatoren onder druk tot 25 augustus 2028.
8. Punt 2, c), is van toepassing vanaf 31 december 2023 op:
a) halfgeleiders als zodanig;
b) halfgeleiders in halfafgewerkte en afgewerkte elektronische apparatuur.
9. Punt 2, c), is met ingang van 31 december 2030 van toepassing op halfgeleiders die worden gebruikt in reserveonderdelen of vervangingsonderdelen voor afgewerkte elektronische apparatuur die vóór 31 december 2023 in de handel is gebracht.
```

### eu-reach-regulation-1907-2006 p-fd0e6f24dc1ff558896b13ed (context by lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89)

```text
10. ►C12 Tot 25 augustus 2024 bedraagt de in punt 2 bedoelde maximumconcentratie 2 000 ppb voor de som van C9-C14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. Vanaf 26 augustus 2024 bedraagt de maximumconcentratie 100 ppb voor de som van C9C-14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten, wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. Deze afwijking geldt niet voor de in punt 2, c), bedoelde voorwerpen. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
11. ►C13 De in punt 2 bedoelde maximumconcentratie bedraagt 1 000 ppb voor de som van C9-C14-PFCA’s, indien deze aanwezig zijn in PTFE-micropoeders die worden geproduceerd door ioniserende doorstraling of door thermische afbraak, alsmede in mengsels en voorwerpen voor industrieel en professioneel gebruik die PTFE-micropoeders bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van PTFE-micropoeders wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
12. Voor de toepassing van deze vermelding zijn aan C9-C14-PFCA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in C9-C14-PFCA’s.
▼C7
69. Methanol
CAS-nr. 67-56-1
EG-nr. 200-659-6
Mag na 9 mei 2019 niet in een concentratie van 0,6 gewichtsprocent of meer in ruitensproeiervloeistoffen of ruitontdooiers voor het grote publiek in de handel worden gebracht.
▼M77
70.
Octamethylcyclotetrasiloxaan (D4)
CAS-nr. 556-67-2
EG-nr. 209-136-7
Decamethylcyclopentasiloxaan (D5)
CAS-nr. 541-02-6
EG-nr. 208-764-9
Dodecamethylcyclohexasiloxaan (D6)
CAS-nr. 540-97-6
EG-nr. 208-762-8
1. Mag niet in de handel worden gebracht:
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (context by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

### eu-reach-regulation-1907-2006 p-89839e4a77ceaea6c07e64e6 (cited by lk-fa24e709-8a7b-4c75-81b1-67f301e39be4)

```text
▼M9 —————
▼M5
45. Difenylether, octabroomderivaat
C12H2Br8O
1. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van meer dan 0,1 gewichtsprocent.
2. Voorwerpen mogen niet in de handel worden gebracht indien zij, ofwel brandvertragende onderdelen daarvan, een concentratie van meer dan 0,1 gewichtsprocent van deze stof bevatten.
3. Punt 2 is echter niet van toepassing op:
— voorwerpen die vóór 15 augustus 2004 in de Gemeenschap in gebruik waren;
— elektrische en elektronische apparatuur die onder Richtlijn 2002/95/EG valt.
46.
a) Nonylfenol
C6H4(OH)C9H19
b) Nonylfenolethoxylaten
(C2H4O)nC15H24O
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor de volgende toepassingen:
1. industriële en institutionele reiniging, behalve:
— chemische reiniging in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
— reiniging in systemen waarbij het wasmiddel in een speciale behandeling wordt gerecycled of verbrand;
```

