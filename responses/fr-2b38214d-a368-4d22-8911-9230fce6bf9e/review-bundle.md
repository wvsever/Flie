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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-5596f916-b0d7-4e74-a871-537807035b73

- inputSha256: `e3c1694c618bc169c40a0111756a4bfc8947c3128a8c9189bbddf497cc7bc90e`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5596f916-b0d7-4e74-a871-537807035b73","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 6(b), derogation that only takes effect with the ban of 23 October 2030: PFAS firefighting foam in portable extinguishers may still be used until 31 December 2030","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid."}],"actor":{"text":"Anyone who uses PFAS firefighting foam in portable extinguishers","evidenceIds":["e1","e2"]},"action":{"text":"From 23 October 2030, when the ban of paragraph 1 starts, up to and including 31 December 2030, may by derogation from that ban still use PFAS in firefighting foam in portable extinguishers in a concentration of 1 mg/l or more for the sum of all PFAS. Before 23 October 2030 paragraph 1 does not yet prohibit this use.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covers use only. Placing portable extinguishers on the market has its own derogation with earlier end dates in paragraph 5(a) and (b).","evidenceIds":["e1","e4","e5","e6"]}],"timing":[{"text":"The prohibition of paragraph 1 starts on 23 October 2030; the derogation ends on 31 December 2030, that day included. It therefore makes a difference to paragraph 1 only between those two dates.","evidenceIds":["e2","e7"]},{"text":"From 23 October 2026 paragraph 7 sets conditions for the use of PFAS firefighting foam \"in accordance with paragraph 1 and paragraph 6(c)\". It does not name paragraph 6(b).","evidenceIds":["e8"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: whether the conditions of use in paragraph 7 also apply to portable extinguishers, before 23 October 2030 or after it. Paragraph 7 names paragraph 1 and paragraph 6(c), not paragraph 6(b), and the archived text gives no further explanation.","The rules on collection, treatment and labelling of unused foam stocks and waste are separate and are not covered here.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5686ab17-d190-4e42-a335-0be939870caf","evidenceIds":["e1"],"note":"Derogation for use in portable extinguishers, split from the composite record."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 6 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2030-10-23","evidenceIds":["e7","e1"],"note":"Future start: the derogation lifts the prohibition of paragraph 1 of entry 82, which starts on 23 October 2030, so it has no effect against that prohibition before that date. The start clause of Regulation (EU) 2025/1988, which introduced the entry, is not archived."},"applicationUntil":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e2"],"note":"Exclusive. Paragraph 6(b): up to and including 31 December 2030."},"verifiedOn":"2026-12-25"}}
```

## lk-5eceb366-1c86-4584-b193-6185e497f7e6

- inputSha256: `c21bf4c55a139ebcb3544c5a9a6848441ea3bf0275dd9e82fcf4e362e905a911`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-123c1935d833eee4dae1289c (cited), eu-reach-regulation-1907-2006/p-e33c728e8a70ef1a66119cc8 (cited), eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (cited), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (context), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (cited), eu-reach-regulation-1907-2006/p-0e4b6e673b317d4aebb66fb7 (context), eu-32026r1168-nl-original/p-41c79b2172204e1ffe58a86a (cited), eu-32026r1168-nl-original/p-8564e6cb72a7fa62f1c9ee6a (cited), eu-32026r1168-nl-original/p-baf196debed199e5cf7aa5d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5eceb366-1c86-4584-b193-6185e497f7e6","kind":"deadline","title":"REACH Annex XVII entry 78, future ban: from 17 October 2031 synthetic polymer microparticles as granular infill for synthetic sports surfaces may not be placed on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"78. Synthetische polymeermicrodeeltjes:\nvaste polymeren die aan beide volgende voorwaarden voldoen:\na) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;\nb) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:\ni) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;\nii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"De volgende polymeren zijn van deze omschrijving uitgesloten:\na) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;\nb) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;\nc) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;\nd) polymeren zonder koolstofatomen in hun chemische structuur."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"4. Punt 1 is niet van toepassing op het in de handel brengen van:\na) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄\na) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;\nb) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-27ef2485901c509918e177bb","quote":"16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.\nDe eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen."},{"id":"e11","sourceId":"eu-32026r1168-nl-original","passageId":"p-8564e6cb72a7fa62f1c9ee6a","quote":"synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik gedurende een jaar of langer permanent in een vaste matrix zijn opgenomen."},{"id":"e12","sourceId":"eu-32026r1168-nl-original","passageId":"p-8564e6cb72a7fa62f1c9ee6a","quote":"in punt 5 wordt punt c) vervangen door:"},{"id":"e13","sourceId":"eu-32026r1168-nl-original","passageId":"p-41c79b2172204e1ffe58a86a","quote":"Punt 2 van de bijlage is van toepassing met ingang van 22 juni 2028."}],"actor":{"text":"Anyone placing covered granules for use on synthetic sports fields and surfaces on the market.","evidenceIds":["e4","e1"]},"action":{"text":"From 17 October 2031 (not before), must not place synthetic polymer microparticles for this use on the market, as such or in mixtures as described in point 1.","evidenceIds":["e4","e9","e1"]},"conditions":[{"text":"The granules are for use on synthetic sports fields and surfaces.","evidenceIds":["e1"]},{"text":"The granules are synthetic polymer microparticles: solid polymers that (a) are contained in particles and make up at least 1% by weight of those particles, or form a continuous surface coating on particles, and (b) at least 1% by weight of those particles have either all dimensions of 5 mm or less, or a length of 15 mm or less and a length-to-diameter ratio greater than 3.","evidenceIds":["e2"]},{"text":"They are placed on the market either as such, or in mixtures in a concentration of 0.01% by weight or more where the microparticles are present to give a sought-after characteristic.","evidenceIds":["e4"]}],"exceptions":[{"text":"Polymers excluded from the definition: polymers from a natural polymerisation process that are not chemically modified substances; polymers shown to be degradable under Appendix 15; polymers shown to have a solubility above 2 g/l under Appendix 16; polymers without carbon atoms in their chemical structure.","evidenceIds":["e3"]},{"text":"Point 1 does not apply to microparticles, as such or in mixtures, for use at industrial sites (point 4(a)) or for product and process oriented research and development in quantities of 1 tonne a year or less (point 4(g)).","evidenceIds":["e5","e6"]},{"text":"Point 1 does not apply to microparticles contained by technical means so that releases to the environment are prevented when used as instructed during the intended end use, microparticles whose physical properties are permanently modified during the intended end use so that the polymer no longer falls within the entry, or microparticles permanently incorporated into a solid matrix for one year or longer during the intended end use (point 5, with point 5(c) as it reads from 22 June 2028).","evidenceIds":["e7","e12","e11","e13"]}],"timing":[{"text":"From 17 October 2031 for this use.","evidenceIds":["e9","e1"]},{"text":"The exemption for microparticles placed on the market before 17 October 2023 does not apply to the uses listed in point 6, which include this use.","evidenceIds":["e10"]},{"text":"Point 5(c) without the minimum of one year is the wording until 21 June 2028. Regulation (EU) 2026/1168 replaces it from 22 June 2028, so the older wording ends before this ban starts.","evidenceIds":["e8","e12","e11","e13"]}],"quantities":[{"text":"At least 0.01% by weight in mixtures.","evidenceIds":["e4"]}],"limitations":["Entry 78 points 1, 4(a) and (g), 5, 6(j) and 16. This is a restriction on placing on the market, not a requirement to remove installed fields by that date. The other point 4 exemptions concern medicines, EU fertilising products, food additives, in vitro diagnostic devices, and food and feed and are not stated here. Whether a particular infill material falls within the definition or an exemption must be established from product evidence.","The information and reporting duties in points 7 to 15 and the test rules of Appendices 15 and 16 are not covered.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2031-10-17","evidenceIds":["e9","e1"],"note":"Future rule: point 6(j) of entry 78 applies the ban of point 1 to granular infill for synthetic sports surfaces from 17 October 2031."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e

- inputSha256: `400ac35a3c3f935b9e0a6af18e546a45190f0a3b67a968614e114fbe72aa96fe`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(b): until 23 April 2027 inclusive, PFAS alcohol-resistant firefighting foam in portable extinguishers may be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."}],"actor":{"text":"Anyone who places PFAS in alcohol-resistant firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from paragraph 1 and until 23 April 2027 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in alcohol-resistant firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covers placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]}],"timing":[{"text":"Until 23 April 2027 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ends on 23 April 2027. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","\"Alcohol-resistant\" is not defined in the archived paragraph 11. For other foam in portable extinguishers the term in point (a) ended on 23 October 2026: lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(b) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived consolidation does not say from when paragraph 5 applies. Regulation (EU) 2025/1988, which introduced the entry, and its entry-into-force clause are not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-04-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 April 2027 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-8c5759b1-38da-4ea6-81af-7102d452b20e

- inputSha256: `02a9020a2fcae5647ecec5f07c479fc031b0107d7845b92a1297bbdec6e66e65`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (context), eu-reach-regulation-1907-2006/p-0e4b6e673b317d4aebb66fb7 (cited), eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c5759b1-38da-4ea6-81af-7102d452b20e","kind":"exception","title":"REACH Annex XVII entry 79, point 3(d): textile used as construction textile is excluded from the PFHxA restrictions of point 1 (from 10 October 2026) and point 2 (not yet applicable, from 10 October 2027)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"De leden 1 en 2 zijn niet van toepassing op:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"textiel dat als bouwtextiel wordt gebruikt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"1. Mogen vanaf 10 oktober 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"2. Mogen vanaf 10 oktober 2027 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in textiel, leder, bont en huiden, met uitzondering van kleding en aanverwante accessoires als bedoeld in lid 1, voor het grote publiek."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"textiel, leder, bont en huiden in kledingstukken en -accessoires voor het grote publiek;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4b6e673b317d4aebb66fb7","quote":"schoeisel voor het grote publiek;"}],"actor":{"text":"Anyone who places textile containing PFHxA, its salts or related substances on the market or uses it.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"The restrictions of points 1 and 2 of entry 79 do not apply to textile that is used as construction textile.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Textile actually used as construction textile.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Point 1 (among others clothing and footwear for the general public) restricts from 10 October 2026, so the exclusion has effect for point 1 from that date.","evidenceIds":["e1","e3","e5","e6"]},{"text":"Point 2 (other textiles, leather, furs and hides for the general public) restricts only from 10 October 2027. Until then there is no restriction under point 2 from which construction textile must be excluded.","evidenceIds":["e1","e4"]}],"limitations":["Entry 79 point 3(d). Does not exempt other PFAS restrictions, other applications, or general chemical-safety obligations. Verify classification and intended use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-10","evidenceIds":["e1","e2","e3","e4"],"note":"The exclusion has no date of its own. It has effect from the first restriction that it lifts, point 1, which starts on 10 October 2026. For point 2 it has effect only from 10 October 2027. The start clause of Regulation (EU) 2024/2462, which inserted the entry, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93cd9fdc-3c88-4194-94a9-49968c8e5098

- inputSha256: `a1578ea48d7eb2e4e1ac78c6b026a177047fb601882b0c93eeea9a360222f1e7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context), eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93cd9fdc-3c88-4194-94a9-49968c8e5098","kind":"exception","title":"REACH Annex XVII entry 63(18): from 29 November 2024 until 28 May 2033 the lead limit for PVC does not apply to six categories of articles with recovered rigid PVC containing less than 1.5% lead","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Punt 15 is van toepassing met ingang van 29 november 2024."}],"actor":{"text":"Anyone placing on the market or using lead in PVC articles that contain recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"The point 15 restriction (0.1% lead or more in PVC articles) does not apply to an article in one of the six categories (a) to (f) when the lead concentration is below 1.5% by weight of the recovered rigid PVC.","evidenceIds":["e1"]},"conditions":[{"text":"(a) Profiles and sheets for exterior applications in buildings and civil engineering works, excluding decks and terraces.","evidenceIds":["e2"]},{"text":"(b) Profiles and sheets for decks and terraces, provided that the recovered PVC is used in a middle layer and is entirely covered with a layer of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e4"]},{"text":"(c) Profiles and sheets for use in concealed spaces or voids in buildings and civil engineering works, where they are inaccessible during normal use, maintenance excluded, for example cable ducts.","evidenceIds":["e3","e5"]},{"text":"(d) Profiles and sheets for interior building applications, provided that the entire surface facing the occupied areas of the building after installation is made of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e6"]},{"text":"(e) Multi-layer pipes, excluding pipes for drinking water, provided that the recovered PVC is used in a middle layer and is entirely covered with a layer of PVC or other material with less than 0.1% lead by weight.","evidenceIds":["e7"]},{"text":"(f) Fittings, excluding fittings for drinking water pipes.","evidenceIds":["e8"]},{"text":"The 1.5% limit applies to all categories, together with the conditions of the category. One category is enough.","evidenceIds":["e1"]},{"text":"From 28 May 2026, rigid PVC recovered from articles of categories (a) to (d) may be used only to produce new articles of any of those categories.","evidenceIds":["e9"]}],"timing":[{"text":"The lead limit of point 15 applies from 29 November 2024. The derogation applies up to and including 28 May 2033; from 29 May 2033 point 15 applies to these articles too, unless point 18 is amended.","evidenceIds":["e1","e11"]},{"text":"The rule on reuse of PVC recovered from categories (a) to (d) applies from 28 May 2026.","evidenceIds":["e9"]},{"text":"The Commission reviews point 18 by 28 May 2028 and amends it if necessary.","evidenceIds":["e10"]}],"quantities":[{"text":"Lead concentration strictly below 1.5% by weight of the recovered rigid PVC.","evidenceIds":["e1"]},{"text":"Covering layers and room-facing surfaces under (b), (d) and (e): lead concentration strictly below 0.1% by weight.","evidenceIds":["e4","e6","e7"]}],"limitations":["Entry 63 point 18. Not a general exemption for recycled PVC: flexible PVC and other articles are outside it. Suppliers also have separate duties of marking (record lk-39007810-0ec8-49e0-8d74-79bdc1754754) and evidence (record lk-47134f61-ecf3-4f82-97c0-7e12309605a3). The point 15 restriction is in record lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b; cadmium in PVC is governed separately by entry 23.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-11-29","evidenceIds":["e11","e1"],"note":"Point 16 of entry 63: point 15, from which point 18 derogates, applies from 29 November 2024. The rule on reuse of PVC recovered from categories (a) to (d) applies only from 28 May 2026."},"applicationUntil":{"status":"KNOWN","value":"2033-05-29","evidenceIds":["e1"],"note":"Exclusive. Point 18: up to and including 28 May 2033. The Commission must review point 18 by 28 May 2028 and can amend it."},"verifiedOn":"2026-12-25"}}
```

## lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69

- inputSha256: `ee6c25d727cb617a7a8824a01068c9836e24a8a82103680131718a42c1f18f53`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(a), ended on 23 October 2026: derogation under which PFAS firefighting foam in portable extinguishers could be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."}],"actor":{"text":"Anyone who placed PFAS in firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"Could, by derogation from paragraph 1 and until 23 October 2026 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covered placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]}],"timing":[{"text":"Until 23 October 2026 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ended on 23 October 2026. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","Alcohol-resistant foam has a longer term in point (b): lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e. \"Alcohol-resistant\" is not defined in the archived paragraph 11.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(a) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived consolidation does not say from when paragraph 5 applies. Regulation (EU) 2025/1988, which introduced the entry, and its entry-into-force clause are not archived."},"applicationUntil":{"status":"KNOWN","value":"2026-10-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 October 2026 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89

- inputSha256: `0246c1026e6f672888a15286d32d16501ad6997a462c262ef0d939570bb14714`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (cited), eu-reach-regulation-1907-2006/p-764b50121dafc3ed5ad913f1 (cited), eu-reach-regulation-1907-2006/p-fd0e6f24dc1ff558896b13ed (context), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89","kind":"exception","title":"Historical (25 February 2023 to 4 July 2025, expired): REACH Annex XVII entry 68(5)(iv) allowed C9-C14 PFCA firefighting foam already in installed systems to be used under four conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-764b50121dafc3ed5ad913f1","quote":"— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-593c7573af2755d518f22e1a","quote":"2. Mogen vanaf 25 februari 2023 niet worden gebruikt of in de handel worden gebracht in:"}],"actor":{"text":"Users of firefighting foam containing C9-C14 PFCAs, their salts or related substances that was already in installed systems.","evidenceIds":["e1","e2"]},"action":{"text":"Could, from 25 February 2023 up to and including 4 July 2025, continue to use the foam for liquid fuel vapour suppression and liquid fuel fires (Class B) when all conditions were met. The derogation has expired and gives no current permission.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"The foam was already in installed systems, mobile or fixed, for liquid fuel vapour suppression and liquid fuel fires (Class B).","evidenceIds":["e2"]},{"text":"The foam was not used for training.","evidenceIds":["e3"]},{"text":"The foam was not used for testing unless all releases were contained.","evidenceIds":["e4"]},{"text":"From 1 January 2023, use was allowed only at sites where all releases could be contained.","evidenceIds":["e5"]},{"text":"Foam stockpiles were managed in accordance with Article 5 of Regulation (EU) 2019/1021.","evidenceIds":["e6"]}],"timing":[{"text":"The use ban of point 2 started on 25 February 2023. The derogation from it applied up to and including 4 July 2025.","evidenceIds":["e1","e7"]},{"text":"The site containment condition applied from 1 January 2023.","evidenceIds":["e5"]}],"limitations":["Entry 68 point 5(iv), historical derogation from the use ban of point 2. The conditions also cover foam that may contain these substances. Regulation (EU) 2019/1021 on persistent organic pollutants is not archived, so the content of its Article 5 was not read. Entry 82 on PFAS in firefighting foam and the persistent organic pollutants rules apply separately.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e7","e1"],"note":"The derogation lifts the use ban of point 2 of entry 68, which starts on 25 February 2023, so it had effect from that date."},"applicationUntil":{"status":"KNOWN","value":"2025-07-05","evidenceIds":["e1"],"note":"Exclusive. Point 5: allowed up to and including 4 July 2025."},"verifiedOn":"2026-12-25"}}
```

## lk-2c646927-3d97-4588-bb72-4c4d832e8508

- inputSha256: `92c826f84c2e05dd599bd8412409c0f5b18333f1d841750e3cef49835f29a675`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e05b88dc9164b3bf1f964522 (context), flemish-enforcement-framework-decree-2023/p-e6c5e12176069f9491049034 (cited), flemish-enforcement-framework-decree-2023/p-0c0612d99b277d19ae818b93 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-b09a0ea1c2c9e9958bc84619 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-second-implementation-decree-2026/p-9a358c085037654c1868853a (context), flemish-enforcement-second-implementation-decree-2026/p-f02edab05fadc3e003ea64e9 (cited), flemish-enforcement-second-implementation-decree-2026/p-a8a4483c6e67930ad6859f9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c646927-3d97-4588-bb72-4c4d832e8508","kind":"financial","title":"Historical (8 September 2023 to 7 September 2026, replaced from 8 September 2026): Flemish enforcement decree art. 28, range of the alternative administrative fine for offences: up to EUR 1,000 per month of maximum imprisonment, or half of the criminal fine for offences that carry only a fine","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0c0612d99b277d19ae818b93","quote":"(1)<DVR 2026-06-05/07, art. 74, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e13","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e14","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-f02edab05fadc3e003ea64e9","versionId":"1544621","versionStart":"2026-09-08","quote":"Artikel 28 van hetzelfde decreet wordt vervangen door wat volgt:"}],"actor":{"text":"Fining authority sanctioning an offence administratively.","evidenceIds":["e1"]},"action":{"text":"Imposed, until 7 September 2026, an alternative administrative fine within the range derived from the criminal penalties. This wording no longer applies: art. 28 was replaced from 8 September 2026.","evidenceIds":["e1","e2","e12","e14"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e5"]},{"text":"For the maximum, art. 69 of the Criminal Code applies, except for Flemish regulation that excludes that article.","evidenceIds":["e9"]},{"text":"Where Flemish regulation raises the minimum or maximum imprisonment or criminal fine for aggravating circumstances, that increase counts for the minimum and maximum of the administrative fine.","evidenceIds":["e10"]}],"exceptions":[{"text":"Unless the sectoral Flemish regulation itself sets the minima and maxima.","evidenceIds":["e4"]}],"timing":[{"text":"Applied from 8 September 2023 to 7 September 2026. Art. 74 of the decree of 5 June 2026 replaced art. 28 from 8 September 2026; the rule since then is in lk-75196dff-6918-45a3-8d9f-dcc8cfd81037 and lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947.","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"Offence with imprisonment, maximum: EUR 1,000 x the number of months of the maximum imprisonment, but not lower than the criminal maximum fine for the offence, plus the surcharge decimes.","evidenceIds":["e1"]},{"text":"Offence that carries only a criminal fine, maximum: half of the maximum criminal fine, plus the surcharge decimes.","evidenceIds":["e6"]},{"text":"Offence with imprisonment, minimum: EUR 250 x the number of months of the minimum imprisonment, but not lower than half of the criminal minimum fine, plus the surcharge decimes.","evidenceIds":["e2","e7"]},{"text":"Offence that carries only a criminal fine, or for which that penalty alone may be imposed, minimum: half of the minimum criminal fine, plus the surcharge decimes.","evidenceIds":["e8"]},{"text":"If the imprisonment is shorter than one month, the basic amounts of EUR 1,000 and EUR 250 are not multiplied.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","The text of art. 69 of the Criminal Code to which art. 28 refers was not read.","Article 28, version before the decree of 5 June 2026. For facts before 8 September 2026 the transitional rules (and the criminal-law principle of the milder law) need checking.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the separate calculation for offences that carry only a fine, art. 69 of the Criminal Code, aggravating circumstances and the scope rule of art. 3 are now stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e11","e1"],"note":"Entry into force of the framework decree of 14 July 2023 in the Justel title block; the archived old art. 28 carries no amendment marker. For a given body of Flemish regulation it applied only from when a decree declared the framework decree applicable (art. 3)."},"applicationUntil":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e13","e12","e14"],"note":"Exclusive. Art. 28 was replaced by art. 74 of the decree of 5 June 2026, in force on 8 September 2026 (art. 87 of that decree). Which version applies to offences committed before that date and sanctioned later was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-22f79df1-c622-46ce-ae0a-7de0f799f7be

- inputSha256: `f50474cb4b556d037cb0c5b303122edcf795e9f7a8c862a584c1e49312bb6ffb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (context), flemish-vlarem-ii-1995/p-e393b4caebe76ba31d281581 (cited), flemish-vlarem-ii-1995/p-9b604e5b1f1c0b1bdba72487 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22f79df1-c622-46ce-ae0a-7de0f799f7be","kind":"obligation","title":"VLAREM II art. 5.6.1.3.10 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): all necessary measures are taken to remove regularly any rainwater in the bund; before removing it the operator makes sure that the water holds no stored product, and if it does, takes all measures to prevent pollution of soil, groundwater or surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e393b4caebe76ba31d281581","versionStart":"2015-06-01","quote":"Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4 ('de exploitant').","evidenceIds":["e3","e4"]},"action":{"text":"Takes the necessary measures to remove rainwater from the bund regularly; before removing it, makes sure the water holds no stored product.","evidenceIds":["e2","e3"]},"conditions":[{"text":"If the water contains stored products, the operator takes all measures to prevent pollution of soil, groundwater or surface water.","evidenceIds":["e3"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Regularly; the text sets no fixed interval. The article is shown in its version from 1 June 2015.","evidenceIds":["e2","e1"]},{"text":"Ended transition (art. 5.6.1.3.18, § 1, second subparagraph): for above-ground tanks that were not classified before 1 June 2015 and became classified in rubric 6.4 from that date, the remaining provisions of the section, which include this duty, had to be met by 1 June 2016 at the latest inside a water-extraction area or protection zone and by 1 June 2018 at the latest outside it. Both dates have passed, so the duty now applies to these tanks too.","evidenceIds":["e7","e8"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","How contaminated bund water must be discharged or disposed of (VLAREM II part 4.2 and VLAREMA) was not read.","Arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1, first subparagraph disapply distance, construction and installation rules for existing and later classified tanks. This operational duty is read as not being one of those rules, but as one of the \"overige bepalingen\" of art. 5.6.1.3.18, § 1, second subparagraph; the text does not name it. That paragraph is quoted in its version from 23 February 2017; an older version was not read.","Split on 24 December 2026 from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.6.1.3.10 (rainwater in the bund)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.6.1.3.10 and art. 5.6.1.1.1. An earlier version may have applied before this date. For above-ground tanks first classified in rubric 6.4 from 1 June 2015 the duty had to be met only by 1 June 2016 or 1 June 2018 (art. 5.6.1.3.18, § 1); that transition has ended."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a99add41-c04a-4106-b282-ef247833f08b

- inputSha256: `97a15f515bd2a22cb5568361c3c94e37339e9f68cb02c297c8c08874f4ecbd68`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-b14b4439d4fb1ef995074b12 (context), subcontracting-act-2024-05-15/p-c62810d2148c117c84e50dc6 (cited), subcontracting-act-2024-05-15/p-3219cbcb43cc7387bae6d9e9 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), subcontracting-act-2024-05-15/p-e7c24ca92970f1e79e4f7d75 (context), subcontracting-act-2024-05-15/p-22704dfbb1900e3462e8387d (cited), subcontracting-act-2024-05-15/p-c45b36694943ab18ef2cf119 (context), subcontracting-act-2024-05-15/p-46db3e17683b078b0f3ec43a (cited), subcontracting-act-2024-05-15/p-a8b92e6dce678896960f4348 (cited), subcontracting-act-2024-05-15/p-24776184f99dae71a37f70a0 (cited), subcontracting-act-2024-05-15/p-3cd605190433c6de16bb1495 (cited), subcontracting-act-2024-05-15/p-cd32204b87b4b843c4071417 (context), subcontracting-act-2024-05-15/p-c36b53952e90e5bd98629b00 (cited), subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a99add41-c04a-4106-b282-ef247833f08b","kind":"obligation","title":"Act of 15 May 2024 art. 182: electronic presence registration at removals workplaces, starting on 1 January 2027 at the latest (RSZ guidance speaks of a temporary suspension)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door middel van een elektronisch aanwezigheidsregistratiesysteem, of;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e11","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e12","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De aanwezigheidsregistratie;"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-22704dfbb1900e3462e8387d","quote":"Elke aannemer op wie een opdrachtgever een beroep doet voor verhuisactiviteiten is ertoe gehouden het registratiesysteem te gebruiken."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-22704dfbb1900e3462e8387d","quote":"Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats waar verhuisactiviteiten worden verricht, registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-46db3e17683b078b0f3ec43a","quote":"Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a8b92e6dce678896960f4348","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat."},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-24776184f99dae71a37f70a0","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats te registreren."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3cd605190433c6de16bb1495","quote":"De verplichtingen in verband met de aanwezigheidsregistratie die in toepassing van deze afdeling berusten bij de werkgever, zijn,"},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3cd605190433c6de16bb1495","quote":"ten laste van de gebruiker."},{"id":"e22","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c36b53952e90e5bd98629b00","quote":"Met een sanctie van niveau 3 worden bestraft:"},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c36b53952e90e5bd98629b00","quote":"de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 182, op artikel 192, tweede tot vierde lid, op artikel 193, op artikel 194 en op artikel 195, tweede en derde lid,"}],"actor":{"text":"Each contractor and subcontractor for removals activities, which must use the registration system or an equivalent method (art. 192) and see to it that every person working on its order registers (art. 194); and every natural person working at a workplace where removals activities are carried out, who must register the start and end of his activities there (art. 196) (scope in arts. 180-181).","evidenceIds":["e1","e13","e14","e16","e19"]},"action":{"text":"From the start of chapter 12, at the latest 1 January 2027 (not before, on the archived texts), presence is registered by an electronic presence registration system (government database plus registration device) or by another automatic method offering equivalent guarantees.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"An alternative automatic method is allowed only with equivalent guarantees and proof that start and end of activities are actually registered.","evidenceIds":["e3","e4"]},{"text":"Each contractor and subcontractor ensures that the data concerning its own undertaking are actually and correctly registered and sent to the database, and that every natural person working on its order registers at the moment the activities at the workplace begin and end; if it engages a subcontractor, it takes measures so that this subcontractor registers and sends all data (art. 194).","evidenceIds":["e15","e16","e17"]},{"text":"The employer gives its workers a means of registration compatible with the device used at the workplace (art. 195). For temporary agency workers the employer's obligations on presence registration rest on the user (art. 197).","evidenceIds":["e18","e20","e21"]},{"text":"Contractors and subcontractors that breach art. 182 are punished with a level 3 sanction (Social Penal Code art. 137/6, inserted by art. 199).","evidenceIds":["e22","e23"]}],"timing":[{"text":"Chapter 12 enters into force on a date set by royal decree, at the latest 1 January 2027.","evidenceIds":["e6"]},{"text":"Justel's list of implementing decrees of the Act of 15 May 2024 (SECONDARY, a listing, not law) names two decrees only: the royal decree of 7 January 2025 fixing the start of sections 2 to 4 of chapter 11 and of art. 178, and a royal decree of 27 November 2024 on the SIOD scientific committee. None sets the start of chapter 12, and none sets the equivalent guarantees for another automatic registration method; on the saved texts chapter 12 therefore enters into force under art. 204 on 1 January 2027, its latest date.","evidenceIds":["e7","e8","e9","e6"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page Check in and out at work says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the attendance registration (aanwezigheidsregistratie), which corresponds to art. 182 of this record. The notice cites no legal instrument, gives no end date and does not name art. 182; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 182 from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e10","e11","e12"]}],"limitations":["Arts. 180-181 limit scope to removals subject to an art. 30quinquies, § 8 declaration and define workplace as the start and end place of the removal. Justel's list (December 2026) shows no royal decree on equivalent guarantees, so what counts as an equivalent automatic method is not yet defined by any saved text.","This parallels the construction presence registration (Checkinatwork) but is a separate statutory regime; no regulatory register entry is linked to removals presence registration, so regulatoryIds is empty.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Chapter 12 enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Justel's list of implementing decrees of the Act (`social-penal-code-act-2024-05-15-implementing-decrees-list`, SECONDARY, a listing and not law, archived in December 2026) shows no such decree, so on the saved texts the statutory latest date of 1 January 2027 applies, unless a decree published after that listing sets an earlier date. A listing cannot prove that no decree exists: check the Official Gazette before relying on the date.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the limitations that said the start decree and the decree on equivalent guarantees 'were not read' are corrected: Justel lists neither, so the latest date of 1 January 2027 applies (new timing claim) and no saved text yet defines equivalent guarantees. Claims otherwise unchanged.","The supply, placement and functioning of the registration device (art. 193) are in lk-04e71ef5-bd9e-4821-beb2-6138f1276481 and the passing on of the system down the chain (art. 192) in lk-b376fa89-d726-4be2-8c0c-f0529ad3a5e0."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6"],"note":"Future rule until this day. Art. 204 of the Act of 15 May 2024: chapter 12 starts on a date set by royal decree and at the latest on 1 January 2027. No archived decree sets an earlier date. An RSZ notice of 23 October 2026 (guidance, not law) says that the presence registration for removals is temporarily suspended; no archived act or decree postpones the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context by lk-5596f916-b0d7-4e74-a871-537807035b73, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-8c5759b1-38da-4ea6-81af-7102d452b20e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited by lk-5596f916-b0d7-4e74-a871-537807035b73, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-5596f916-b0d7-4e74-a871-537807035b73, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-5596f916-b0d7-4e74-a871-537807035b73, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context by lk-5596f916-b0d7-4e74-a871-537807035b73, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6, lk-8c5759b1-38da-4ea6-81af-7102d452b20e)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (context by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 12 december 2024 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij de rechtstreekse aanbrenging of de overbrenging van polyurethaancoating op textiel en papier of bij de productie van polyurethaanmembranen, en met ingang van 12 december 2025 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij het droog- en natspinnen van synthetische vezels.
▼M74
77. Formaldehyde
CAS-nr. 50-00-0
EG-nr. 200-001-8
en formaldehydeafgevende stoffen
1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:
a) 0,062 mg/m3 voor meubels en voorwerpen op houtbasis;
b) 0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis.
De eerste alinea is niet van toepassing op:
a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;
b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;
c) voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;
d) voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;
e) voorwerpen waarvoor de beperking van vermelding 72 geldt;
f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;
g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;
i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;
j) tweedehandsartikelen.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

### eu-reach-regulation-1907-2006 p-0e4b6e673b317d4aebb66fb7 (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6, lk-8c5759b1-38da-4ea6-81af-7102d452b20e)

```text
▼M78
79. Undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen:
a) met een lineaire of vertakte perfluoropentylgroep met de formule C5F11-, die rechtstreeks met een ander koolstofatoom verbonden is, als een van de structurele elementen, of
b) met een lineaire of vertakte perfluorhexylgroep met de formule C6F13-.
De volgende stoffen zijn van deze omschrijving uitgesloten:
a) C6F14;
b) C6F13-C(=O)OH, C6F13-C(=O)O-X′ or C6F13-CF2-X′ (waarbij X′ = eender welke groep, met inbegrip van zouten);
c) alle stoffen met een perfluoralkylgroep met de formule C6F13-, die rechtstreeks met een zuurstofatoom in een van de niet-eindstandige koolstofatomen zijn verbonden.
1. Mogen vanaf 10 oktober 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in:
a) textiel, leder, bont en huiden in kledingstukken en -accessoires voor het grote publiek;
b) schoeisel voor het grote publiek;
c) papier en karton dat wordt gebruikt als met levensmiddelen in contact komend materiaal, binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004;
d) mengsels voor het grote publiek;
e) cosmetische producten zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009.
2. Mogen vanaf 10 oktober 2027 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in textiel, leder, bont en huiden, met uitzondering van kleding en aanverwante accessoires als bedoeld in lid 1, voor het grote publiek.
3. De leden 1 en 2 zijn niet van toepassing op:
a) persoonlijke beschermingsmiddelen die bedoeld zijn om gebruikers te beschermen tegen risico’s die binnen het toepassingsgebied van risicocategorie III, punten a), c) tot en met f), h) en l), van bijlage I bij Verordening (EU) 2016/425 vallen;
b) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
c) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/746 vallen;
d) textiel dat als bouwtextiel wordt gebruikt.
```

### eu-32026r1168-nl-original p-41c79b2172204e1ffe58a86a (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
Artikel 2
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Punt 1 van de bijlage is van toepassing met ingang van 17 oktober 2023.
Punt 2 van de bijlage is van toepassing met ingang van 22 juni 2028.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 1 juni 2026.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L 396 van 30.12.2006, blz. 1, ELI: http://data.europa.eu/eli/reg/2006/1907/oj.
(2) Verordening (EU) 2023/2055 van de Commissie van 25 september 2023 tot wijziging van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) wat betreft synthetische polymeermicrodeeltjes (PB L 238 van 27.9.2023, blz. 67, ELI: http://data.europa.eu/eli/reg/2023/2055/oj).
(3) Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik (PB L 311 van 28.11.2001, blz. 67, ELI: http://data.europa.eu/eli/reg/2001/83/oj).
(4) Verordening (EU) 2019/6 van het Europees Parlement en de Raad van 11 december 2018 betreffende diergeneesmiddelen en tot intrekking van Richtlijn 2001/82/EG (PB L 4 van 7.1.2019, blz. 43, ELI: http://data.europa.eu/eli/reg/2019/6/oj).
BIJLAGE
In bijlage XVII bij Verordening (EG) nr. 1907/2006 wordt vermelding 78 als volgt gewijzigd:
1)
punt 4 wordt als volgt gewijzigd:
a)
punt b) wordt vervangen door:
“b)
```

### eu-32026r1168-nl-original p-8564e6cb72a7fa62f1c9ee6a (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
“geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6;”
b)
het volgende punt g) wordt toegevoegd:
“g)
synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder;”
2)
in punt 5 wordt punt c) vervangen door:
“c)
synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik gedurende een jaar of langer permanent in een vaste matrix zijn opgenomen.”
ELI: http://data.europa.eu/eli/reg/2026/1168/oj
ISSN 1977-0758 (electronic edition)
```

### eu-32026r1168-nl-original p-baf196debed199e5cf7aa5d0 (context by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
Artikel 1
Bijlage XVII bij Verordening (EG) nr. 1907/2006 wordt gewijzigd overeenkomstig de bijlage bij deze verordening.
```

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context by lk-93cd9fdc-3c88-4194-94a9-49968c8e5098)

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

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited by lk-93cd9fdc-3c88-4194-94a9-49968c8e5098)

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

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited by lk-93cd9fdc-3c88-4194-94a9-49968c8e5098)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context by lk-93cd9fdc-3c88-4194-94a9-49968c8e5098, lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89)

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

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (cited by lk-d4dce6c7-ad85-4fc7-aafc-02c61f10ab89)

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

### flemish-enforcement-framework-decree-2023 p-e05b88dc9164b3bf1f964522 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 27 TOEKOMSTIG RECHT.
§ 1. De bestuurlijke sanctie kan worden opgelegd aan personen die het misdrijf of de inbreuk hebben uitgevoerd, er opdracht toe hebben gegeven of er hun medewerking aan hebben verleend.
§ 2. Een bestuurlijke sanctie kan worden opgelegd aan rechtspersonen voor misdrijven en inbreuken die hetzij een intrinsiek verband hebben met de verwezenlijking van hun doel of de waarneming van hun belangen, of die, naar blijkt uit de concrete omstandigheden, voor hun rekening zijn gepleegd. Als een bestuurlijke sanctie wordt opgelegd aan rechtspersonen, sluit dat niet uit dat een bestuurlijke sanctie wordt opgelegd aan natuurlijke personen voor dezelfde feiten.
Met rechtspersonen als vermeld in het eerste lid worden gelijkgesteld:
1° maatschappen;
2° vennootschappen in oprichting.
§ 3. Ondernemingen zijn burgerrechtelijk aansprakelijk voor de bestuurlijke sancties die opgelegd worden aan hun organen en aan de personen voor wie ze aansprakelijk zijn conform artikel [1 6.15]1 van het Burgerlijk Wetboek.
§ 4. Behalve na tegenbewijs worden natuurlijke personen die houder zijn van de kentekenplaat van een [1 vervoermiddel]1 dat dienstig was voor het plegen van een misdrijf of een inbreuk, geacht de bestuurder te zijn van dat [1 vervoermiddel]1. Hetzelfde geldt voor gebruikelijke bestuurders van [1 vervoermiddelen]1 die geregistreerd staan op naam van een rechtspersoon.
§ 5. Aan personen die op het ogenblik van de feiten de volle leeftijd van achttien jaar nog niet hebben bereikt, kan alleen een bestuurlijke sanctie worden opgelegd als de Vlaamse regelgeving, waarin het misdrijf of de inbreuk wordt bepaald, daarin uitdrukkelijk voorziet.
§ 6. Voor de doeleinden van bestuurlijke sanctionering kan de beboetingsinstantie toegang vragen tot het Centraal Strafregister, vermeld in artikel 589 van het Wetboek van Strafvordering. Hetzelfde geldt voor de toezichthouder voor het bepalen van het bedrag van de bestuurlijke geldboete conform artikel 87, § 2, van dit decreet.
----------
(1)<DVR 2026-06-05/07, art. 73, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-e6c5e12176069f9491049034 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28. Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete:
1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;
2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen.
Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten. Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd.
Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid.
```

### flemish-enforcement-framework-decree-2023 p-0c0612d99b277d19ae818b93 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28 TOEKOMSTIG RECHT.
[1 Behalve in de gevallen waarin de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete, waarvan het minimum en het maximum gelijk zijn aan de helft van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd.
In afwijking van het eerste lid zijn het minimum en maximum van de alternatieve geldboete die kan worden opgelegd aan natuurlijke personen, gelijk aan drie vierde van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd als dat misdrijf ook met een gevangenisstraf bestraft kan worden, maar niet lager dan het minimum en maximum, vermeld in artikel 36, negende lid, 1°, van het Strafwetboek.]1
----------
(1)<DVR 2026-06-05/07, art. 74, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023 p-9f9fff56f7ca029bfb6bca34 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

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
Dossiernummer : 2023071422
Naar boven
Naar boven
```

### flemish-enforcement-framework-decree-2023 p-88397e6bff2ecebfddbbea12 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Titel
2023044829
14 JULI 2023. - Kaderdecreet over de handhaving van Vlaamse regelgeving(NOTA : Raadpleging van vroegere versies vanaf 29-08-2023 en tekstbijwerking tot 12-06-2026)
Bron: Vlaamse Overheid
Publicatie: 29 augustus 2023
Nummer: 2023044829
bladzijde: 70650
Dossiernummer: 2023-07-14/22
Inwerkingtreding : 8 september 2023
Deze tekst wijzigt de volgende tekst:
2019040957
5 gearchiveerde versies
9 uitvoeringbesluiten
```

### flemish-enforcement-framework-decree-2023 p-4c38f424da73938e9e06beb6 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen en definities
```

### flemish-enforcement-framework-decree-2023 p-b09a0ea1c2c9e9958bc84619 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 29. Naast de bestuurlijke geldboete kan de bestuurlijke verbeurdverklaring worden opgelegd van:
1° zaken of dieren die het voorwerp van het misdrijf of de inbreuk uitmaken, en zaken of dieren die gediend hebben of bestemd waren voor het plegen van het misdrijf of de inbreuk, als ze eigendom zijn van de te beboeten persoon of de onderneming, vermeld in artikel 27, § 3;
2° zaken of dieren die uit het misdrijf of de inbreuk voortkomen;
3° een geldbedrag ter waarde van maximaal het brutovermogensvoordeel dat uit het misdrijf of de inbreuk is verkregen;
4° een geldbedrag ten belope van maximaal de expertisekosten die van overheidswege noodzakelijk waren voor de ontdekking en het bewijs van het misdrijf of de inbreuk en die nog niet zijn voldaan.
```

### flemish-enforcement-second-implementation-decree-2026 p-bb2b191c47812d7059e5047f (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
```

### flemish-enforcement-second-implementation-decree-2026 p-75636d087e62fe55d9bdc559 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Dit decreet treedt in werking op 8 september 2026, met uitzondering van:
1° artikel 2 tot en met 8 en artikel 10 tot en met 13, die in werking treden op 1 januari 2028;
2° artikel 58 en artikel 61, 1°, die in werking treden twee jaar na de bekendmaking van dit decreet in het Belgisch Staatsblad. De Vlaamse Regering kan een datum van inwerkingtreding vaststellen die hieraan voorafgaat;
3° artikel 82, dat in werking treedt op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-enforcement-second-implementation-decree-2026 p-df4e6a0d241bf603e0a566a2 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
In artikel 24 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt de zinsnede “gevangenisstraf van ten minste vier maanden en ten hoogste vijf jaar en een geldboete van 300 euro tot 100.000 euro of met een van deze straffen alleen.” vervangen door de zinsnede “straf van niveau 2.”;
2° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 800.000 euro voor het misdrijf, vermeld in het eerste lid.”;
3° in paragraaf 2 wordt de zinsnede “De in § 1 vermelde straffen worden verdubbeld” vervangen door de zinsnede “Het misdrijf, vermeld in para-graaf 1, eerste lid, wordt bestraft met een straf van niveau 3”;
4° in paragraaf 2 worden de woorden “de inbreuk” telkens vervangen door de woorden “het misdrijf”;
5° aan paragraaf 2 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 1.600.000 euro.”;
6° er wordt een paragraaf 3 toegevoegd, die luidt als volgt:
“§3. De poging tot het plegen van de misdrijven, vermeld in paragraaf 1 en 2, wordt bestraft met dezelfde straf als het voltooide misdrijf.”.
```

### flemish-enforcement-second-implementation-decree-2026 p-9a358c085037654c1868853a (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
In artikel 27 van hetzelfde decreet worden de volgende wijzigingen aange-bracht:
1° in paragraaf 3 wordt het getal “1384” vervangen door de zinsnede “6.15”;
2° in paragraaf 4 wordt het woord “voertuig” telkens vervangen door het woord “vervoermiddel”;
3° in paragraaf 4 wordt het woord “voertuigen” vervangen door het woord “vervoermiddelen”.
```

### flemish-enforcement-second-implementation-decree-2026 p-f02edab05fadc3e003ea64e9 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Artikel 28 van hetzelfde decreet wordt vervangen door wat volgt:
“Art. 28. Behalve in de gevallen waarin de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete, waarvan het minimum en het maximum gelijk zijn aan de helft van respectievelijk het minimum en het maximum van de strafrechte-lijke geldboete die voor het misdrijf kan worden opgelegd.
In afwijking van het eerste lid zijn het minimum en maximum van de alternatieve geldboete die kan worden opgelegd aan natuurlijke personen, gelijk aan drie vierde van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd als dat misdrijf ook met een gevangenisstraf bestraft kan worden, maar niet lager dan het minimum en maximum, vermeld in artikel 36, negende lid, 1°, van het Strafwetboek.”.
```

### flemish-enforcement-second-implementation-decree-2026 p-a8a4483c6e67930ad6859f9a (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
In artikel 52, derde lid, van hetzelfde decreet wordt tussen de zinsnede “te leveren.” en de woorden “De overschrijding” de zin “De Vlaamse Regering kan een maximale hersteltermijn bepalen.” ingevoegd.
```

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-e393b4caebe76ba31d281581 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.3.10. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.
```

### flemish-vlarem-ii-1995 p-9b604e5b1f1c0b1bdba72487 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.3.12. (vanaf 2015-06-01)
De bereikbaarheid van het tankenpark wordt zodanig opgevat dat:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° het verkeer in de zones waar redelijkerwijze brand- en ontploffingsgevaar bestaat tot een minimum wordt beperkt;
2° het tankenpark op een gemakkelijke wijze toegankelijk is;
3° een gemakkelijke toegang bestaat voor het interventiematerieel;
4° de voertuigen waarmee de producten worden af- of aangevoerd zich tijdens het laden of lossen, voorzover dit technisch mogelijk is, bevinden op een laad-losplaats gelegen buiten de reglementaire grootte van de rijbaan.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-22f79df1-c622-46ce-ae0a-7de0f799f7be)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### subcontracting-act-2024-05-15 p-b14b4439d4fb1ef995074b12 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 181. Dit hoofdstuk is van toepassing op:
1° de werknemers die activiteiten uitvoeren voor de in 2° bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, met inbegrip van de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1°bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en zelfstandigen bedoeld in artikel 139 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2° de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer verhuisactiviteiten verrichten;
3° de aannemers en onderaannemers;
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden verricht.
Onderafdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### subcontracting-act-2024-05-15 p-c62810d2148c117c84e50dc6 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 182. § 1. Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, of;
2° door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2°, bedoelde registratie ten minste moet beantwoorden.
§ 2. Het registratiesysteem bedoeld in § 1, 1°, omvat:
1° een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank.
Onderafdeling 4. - Registratiegegevens en verwerking ervan
```

### subcontracting-act-2024-05-15 p-3219cbcb43cc7387bae6d9e9 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 183. § 1. Het registratiesysteem bedoeld in artikel 182, § 1, eerste lid, 1°, en de registratiewijze, bedoeld in artikel 182, § 1, eerste lid, 2°, geven de volgende gegevens weer:
1° het identificatienummer van de natuurlijke persoon bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats waar de verhuisactiviteiten worden verricht;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de arbeidsplaats waar verhuisactiviteiten worden verricht;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6° het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats.
§ 2. De gegevens bedoeld in § 1 zijn sociale gegevens van persoonlijke aard bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
§ 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem, bedoeld in artikel 182 moet beantwoorden met name:
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van dit hoofdstuk.
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### subcontracting-act-2024-05-15 p-e7c24ca92970f1e79e4f7d75 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 191. De verwerkingsverantwoordelijke treft de passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van de persoonsgegevens tegen toevallige of ongeoorloofde vernietiging, tegen toevallig verlies, evenals tegen de wijziging van of de toegang tot, en iedere andere niet toegelaten verwerking van persoonsgegevens.
Deze maatregelen verzekeren een passend beveiligingsniveau, rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen persoonsgegevens en de potentiële risico's.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in dit artikel nader bepalen.
```

### subcontracting-act-2024-05-15 p-22704dfbb1900e3462e8387d (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 192. De aannemer stelt het registratiesysteem ter beschikking van de onderaannemers op wie hij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toepassen.
Elke aannemer op wie een opdrachtgever een beroep doet voor verhuisactiviteiten is ertoe gehouden het registratiesysteem te gebruiken.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid beroep doet of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 182, § 1, eerste lid, 2°, toe te passen.
```

### subcontracting-act-2024-05-15 p-c45b36694943ab18ef2cf119 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 193. De in artikel 192 bedoelde personen, met uitzondering van de particulier, zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in dit artikel nader bepalen.
```

### subcontracting-act-2024-05-15 p-46db3e17683b078b0f3ec43a (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 194. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 183, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats waar verhuisactiviteiten worden verricht, registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevensbeschermingsautoriteit, de maatregelen bedoeld in het tweede lid nader bepalen.
```

### subcontracting-act-2024-05-15 p-a8b92e6dce678896960f4348 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 195. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een onderaannemer is verantwoordelijk voor de aflevering aan deze onderaannemer van het registratiemiddel, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
```

### subcontracting-act-2024-05-15 p-24776184f99dae71a37f70a0 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 196. Elke natuurlijke persoon bedoeld in artikel 180 die zich aanbiedt op een arbeidsplaats waar verhuisactiviteiten worden verricht, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats te registreren.
```

### subcontracting-act-2024-05-15 p-3cd605190433c6de16bb1495 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 197. De verplichtingen in verband met de aanwezigheidsregistratie die in toepassing van deze afdeling berusten bij de werkgever, zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Onderafdeling 5. - Sancties
```

### subcontracting-act-2024-05-15 p-cd32204b87b4b843c4071417 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 198. De inbreuken op de bepalingen van de onderafdeling 4. Registratiegegevens en verwerking ervan en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze afdeling en de uitvoeringsbesluiten ervan.
```

### subcontracting-act-2024-05-15 p-c36b53952e90e5bd98629b00 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 199. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/6 ingevoegd, luidende:
"Art. 137/6. Aanwezigheidsregistratie op de plaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 3 worden bestraft:
1° de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 182, op artikel 192, tweede tot vierde lid, op artikel 193, op artikel 194 en op artikel 195, tweede en derde lid, van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen;
2° de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 195, eerste lid, van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen.
Voor de inbreuken bedoeld in het eerste lid wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen.".
```

### subcontracting-act-2024-05-15 p-585b03addb79fc83d8697dbf (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 200. In dezelfde afdeling 5, wordt een artikel 137/7 ingevoegd, luidende:
"Art. 137/7. Aanwezigheidsregistratieplicht van de werknemers op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 1 wordt bestraft de werknemer bedoeld in artikel 181 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen die zich, in strijd met artikel 196 van diezelfde wet, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats niet registreert op het ogenblik ze beginnen en eindigen.".
Afdeling 2. - Hoofdelijke aansprakelijkheid voor de sociale bijdragen
```

