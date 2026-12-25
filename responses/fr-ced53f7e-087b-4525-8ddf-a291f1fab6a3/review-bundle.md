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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 }
]
```

## lk-0420d869-e064-48ca-8f09-b69e1a24e193

- inputSha256: `71716e4d35092c8f42f134bce3d0b986b2d1c220ea5eb2d9ddfb5fe039f867f3`
- dependencyDigests: `{"lk-487891ae-54af-41d5-861a-452d0d38d7d7": "bd11d279c4500012ca18a24d1569d52069754bb780e50054f2746f3d7490f9e3"}`
- passages: brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (context), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0420d869-e064-48ca-8f09-b69e1a24e193","kind":"exception","title":"Brudalex art. 3.7.2 (wording of the decree of 24 October 2024, in force from 1 August 2025): the waste streams of art. 3.7.1 § 1 collected in the Brussels-Capital Region may be gathered in the same container or the same vehicle, provided the streams are kept apart in separate receptacles","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever gathers the waste streams of art. 3.7.1 § 1 collected in the Brussels-Capital Region; the article is worded in the passive and names no actor.","evidenceIds":["e1"]},"action":{"text":"May gather the different streams of art. 3.7.1 § 1 in the same container or in the same vehicle.","evidenceIds":["e1"]},"conditions":[{"text":"The streams are kept apart from each other in separate receptacles.","evidenceIds":["e1"]},{"text":"The streams are those of art. 3.7.1 § 1 collected in the Brussels-Capital Region.","evidenceIds":["e1"]}],"timing":[{"text":"The archived note after the article gives 1 August 2025 as the entry into force of the present wording (decree of 24 October 2024, art. 1.17).","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split by article from lk-cdd56278-f35c-457d-8125-97b9d43531b1, which held art. 3.7.1 and art. 3.7.2 together; this record holds art. 3.7.2 only, which has its own wording and start date. The sixteen streams of art. 3.7.1 § 1 are held in lk-487891ae-54af-41d5-861a-452d0d38d7d7. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 24 October 2024 (published 13 February 2025) as changing art. 3.7.2; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decree and the wording of art. 3.7.2 before 1 August 2025 are not archived.","Art. 3.2.7 § 4 (the sorted streams of art. 3.7.1 are transported separately) is a separate rule and is not held here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Present wording from 1 August 2025 (art. 1.17 of the decree of 24 October 2024, per the Justel note). The amending decree is not archived; the date is the one in the Justel note. The earlier wording was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cdd56278-f35c-457d-8125-97b9d43531b1","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.2 (streams of art. 3.7.1 § 1 in one container or vehicle if kept apart)."},{"type":"DEPENDS_ON","target":"lk-487891ae-54af-41d5-861a-452d0d38d7d7","evidenceIds":["e1"],"note":"The permission applies to \"de verschillende afvalstromen bedoeld in artikel 3.7.1 § 1\", which the target lists."}]}
```

## lk-133bf969-52cb-4844-9488-978c0debe0c4

- inputSha256: `5725463a4a137099c473b5d3a67b86c7b6278c293e46a5c65dfee4dae278d868`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d67951eff2b1a61459ede122 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-73d703103a355fb4ae3727bd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-133bf969-52cb-4844-9488-978c0debe0c4","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 2, fifth, sixth and eighth subparagraphs (dewatering of subrubric 53.2, version from 8 April 2025): unless the permit states otherwise and if the water meets the quality requirements, at least part of the water of dewaterings linked to an excavation and active more than 30 days is returned underground where an infiltration facility can be placed on public domain or site land reachable with a pipe of at most 200 m from the pump (500 m for dewaterings classified in class 1 and active more than six months); not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d67951eff2b1a61459ede122","quote":"5.53.6.1.3. (08/04/2025 - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d67951eff2b1a61459ede122","quote":"5.53.6.1.1. (08/04/2025 - ...)"}],"actor":{"text":"Operator of a dewatering of subrubric 53.2 (dewatering technically necessary for works or for laying utilities) linked to an excavation (bouwput).","evidenceIds":["e1","e7","e3"]},"action":{"text":"Returns at least part of the dewatering water underground.","evidenceIds":["e3"]},"conditions":[{"text":"The dewatering water meets the quality requirements of the second and third subparagraphs of § 2.","evidenceIds":["e3"]},{"text":"The water comes from dewaterings linked to an excavation that are active for more than 30 days.","evidenceIds":["e3"]},{"text":"An infiltration facility can be placed on public domain or on site land and reached via public domain or site land with a pipe of at most 200 m from the location of the dewatering pump; the distance is 500 m for dewaterings linked to an excavation that are classified in class 1 and active for more than six months. In annex 1 (version from 3 November 2026), the class-1 entry of subrubric 53.2 is 3°, a net pumped volume per IIOA above 180,000 m³.","evidenceIds":["e3","e4","e10"]}],"exceptions":[{"text":"The environmental permit may provide otherwise, both for the return duty and for the 500 m distance.","evidenceIds":["e3","e4"]},{"text":"Not applicable to activities permitted or acknowledged (akte genomen) before 1 July 2025 that started by 31 December 2026.","evidenceIds":["e6"]}],"timing":[{"text":"Arts. 5.53.6.1.1 and 5.53.6.1.3 in the version from 8 April 2025, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e2","e8","e9"]}],"quantities":[{"text":"More than 30 days; pipe of at most 200 m, raised to 500 m for class-1 dewaterings active more than six months.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), whose table of contents lists arts. 5.53.6.1.1 and 5.53.6.1.3 from 8 April 2025 without an end date; the Official Gazette texts were not read.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classification list is annex 1 to VLAREM II, quoted in its version from 3 November 2026 (a version from 26 September 2027 is archived and was not used here). Permit or notification conditions that may override these rules were not checked.","The 75% return for deep lowering (seventh subparagraph) of art. 5.53.6.1.3 § 2 is stated in lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654. Distances, durations and depths are inputs a planner could show; Flie must not decide on its own whether infiltration is technically possible or whether the water meets the quality requirements.","Split on 25 December 2026 from lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434; this record states only the partial return of the fifth and sixth subparagraphs with the transitional rule of the eighth.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434","evidenceIds":["e3","e4"],"note":"Atomic successor: the partial return of § 2, fifth and sixth subparagraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3","e6"],"note":"Start of the archived version of VLAREM II art. 5.53.6.1.3; the eighth subparagraph excludes activities permitted or acknowledged before 1 July 2025 that started by 31 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-487891ae-54af-41d5-861a-452d0d38d7d7

- inputSha256: `bd11d279c4500012ca18a24d1569d52069754bb780e50054f2746f3d7490f9e3`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-487891ae-54af-41d5-861a-452d0d38d7d7","kind":"obligation","title":"Brudalex art. 3.7.1 §§ 1, 3 and 4 (separate collection of non-household waste, § 1 in the wording of the decree of 23 June 2022, in force from 8 August 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams (PMD packaging, paper and cardboard, packaging glass, bio-waste, hazardous waste, extended-producer-responsibility waste and used cooking oil, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping, animal by-products, infectious care waste and rubble); holders of waste from building and demolition sites that need no declaration or environmental permit, and holders of waste arising on board vehicles, trains, aircraft and ships, are exempt from § 1 except for sorting hazardous waste","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts the listed streams: PMD packaging without contents of at most 8 litres, dry and clean paper and cardboard, colourless and coloured packaging glass, bio-waste (garden and park waste; food and kitchen waste of offices, restaurants, wholesale, canteens, catering and shops and similar food-industry waste), hazardous waste, waste to be collected separately under extended producer responsibility and used cooking oils and fats, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film other than PMD, plastic strapping, animal by-products, infectious care waste, and rubble.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The holder of waste produced on building and demolition sites that are not subject to a declaration or an environmental permit under the permits ordinance is not subject to § 1, except for sorting hazardous waste (§ 3).","evidenceIds":["e4"]},{"text":"The holder of waste arising on board vehicles, trains, aircraft and ships is not subject to § 1, except for sorting hazardous waste (§ 4).","evidenceIds":["e6"]}],"timing":[{"text":"The archived note after the article gives 8 August 2022 as the entry into force of § 1 as replaced by the decree of 23 June 2022 (art. 1.29); whether every listed stream applied from that day is not established on the archived text (see legalValidity).","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split by article from lk-cdd56278-f35c-457d-8125-97b9d43531b1. This record holds art. 3.7.1 § 1 with the § 3 and § 4 exemptions, which refer only to § 1; art. 3.7.2 (streams in one container or vehicle if kept apart), which has its own wording and start date of 1 August 2025, is lk-0420d869-e064-48ca-8f09-b69e1a24e193. The start date is now that of § 1 as replaced in 2022 (8 August 2022). The chapter 17 rule of § 2 is lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9. The amending decree of 23 June 2022 with its own start and transitional clauses is not archived, so whether one of the listed streams started later than 8 August 2022 is not established. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites; separate proposition) and was not verified here. Art. 19 of the waste ordinance is held by lk-42fec2de-ed96-4293-afd9-a796190dd23a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e5"],"note":"§ 1 with the sixteen streams has its present wording from 8 August 2022 (art. 1.29 of the decree of 23 June 2022, per the Justel note); §§ 3 and 4 carry no amendment marker in the archived text. The decree of 23 June 2022 is not archived; the date is the one in the Justel note, and a separate start for single streams was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cdd56278-f35c-457d-8125-97b9d43531b1","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 1 with the § 3 and § 4 exemptions (sixteen streams for holders of non-household waste)."},{"type":"IMPLEMENTS","target":"lk-42fec2de-ed96-4293-afd9-a796190dd23a","evidenceIds":["e1"],"note":"Art. 3.7.1 § 1 sets the streams the holder sorts \"conform artikel 19 van de ordonnantie afvalstoffen\"; the ordinance duty is held in the target."}]}
```

## lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e

- inputSha256: `740d5cb0a4efcaf2ad9e3ed3db28cc1c43805e5dd2288f15e8495e58bdc60d98`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (cited), flemish-vlarem-ii-1995/p-3367e0e06712d3d70eb3fd35 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e","kind":"obligation","title":"VLAREM II art. 6.5.3.5, second sentence (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): a tank with a water capacity of 3,000 litres or more has a manhole whose opening has an inscribed circle of at least 0.50 m diameter","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.5. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"ART. 6.5.3.5. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Provides the tank with a manhole whose opening has an inscribed circle with a diameter of at least 0.50 m.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]},{"text":"The water capacity of the tank is 3,000 litres or more.","evidenceIds":["e1"]}],"exceptions":[{"text":"For existing tanks, meaning tanks first filled before 1 August 1995, the provisions of chapter 6.5 on ban and/or distance rules and on construction and installation methods do not apply; a tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules (art. 6.5.7.1). Whether the manhole rule is such a construction or installation provision is a reading of the text.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.5 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e4","e5","e2","e6"]}],"quantities":[{"text":"Water capacity of 3,000 litres or more; inscribed circle of the manhole opening at least 0.50 m in diameter.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists the section heading and the article's version quoted; the Official Gazette texts were not read.","Heating-oil tanks outside chapter 6.5 (for example classified storage installations, or above-ground tanks under section 6.5.2) fall under other provisions that are not covered here. The slope rule (first sentence) of art. 6.5.3.5 is stated in lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b; annex 5.17.2 and the codes of good practice were not read.","Split on 25 December 2026 from lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24; this record states only the manhole rule (second sentence).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24","evidenceIds":["e1"],"note":"Atomic successor: the manhole for tanks of 3,000 litres or more (art. 6.5.3.5, second sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e2","e7","e8","e9","e5","e1"],"note":"Start of the archived versions of VLAREM II arts. 6.5.1.1 (scope), 6.5.4.1 (supervised placement) and 6.5.7.1 (existing tanks), on which the record relies. Art. 6.5.3.5 is printed in its version from 1 March 2009, so it applied earlier with older wordings of those articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654

- inputSha256: `9899e67031d7365dab48800b302988844bd96b5e2e2b14da2e90b5ed50b8be6d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d67951eff2b1a61459ede122 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-73d703103a355fb4ae3727bd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 2, seventh and eighth subparagraphs (dewatering of subrubric 53.2, version from 8 April 2025): unless the permit provides otherwise and if the water meets the quality requirements, for the parts of a dewatering installation for an excavation active more than 30 days where the maximum lowering of the groundwater level is more than 6 m below ground level, at least 75% of the extracted flow is returned underground; not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d67951eff2b1a61459ede122","quote":"5.53.6.1.3. (08/04/2025 - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d67951eff2b1a61459ede122","quote":"5.53.6.1.1. (08/04/2025 - ...)"}],"actor":{"text":"Operator of a dewatering of subrubric 53.2 (dewatering technically necessary for works or for laying utilities) linked to an excavation (bouwput).","evidenceIds":["e1","e7","e5"]},"action":{"text":"Returns the dewatering water underground for at least 75% of the extracted flow at the parts of the installation concerned.","evidenceIds":["e5"]},"conditions":[{"text":"The dewatering water meets the quality requirements of the second and third subparagraphs of § 2.","evidenceIds":["e5"]},{"text":"Parts of the dewatering installation for an excavation that is active for more than 30 days, where the maximum lowering of the groundwater level is more than six metres below ground level. This duty has its own trigger and applies alongside the partial return of the fifth and sixth subparagraphs where both are met; the 200 m or 500 m reach condition does not apply to it.","evidenceIds":["e5"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e5"]},{"text":"Not applicable to activities permitted or acknowledged (akte genomen) before 1 July 2025 that started by 31 December 2026.","evidenceIds":["e6"]}],"timing":[{"text":"Arts. 5.53.6.1.1 and 5.53.6.1.3 in the version from 8 April 2025, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e2","e8","e9"]}],"quantities":[{"text":"More than 30 days; maximum lowering more than 6 m below ground level; at least 75% of the extracted flow.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), whose table of contents lists arts. 5.53.6.1.1 and 5.53.6.1.3 from 8 April 2025 without an end date; the Official Gazette texts were not read.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classification list is annex 1 to VLAREM II, quoted in its version from 3 November 2026 (a version from 26 September 2027 is archived and was not used here). Permit or notification conditions that may override these rules were not checked.","The partial return within 200 m or 500 m (fifth and sixth subparagraphs) of art. 5.53.6.1.3 § 2 is stated in lk-133bf969-52cb-4844-9488-978c0debe0c4. Distances, durations and depths are inputs a planner could show; Flie must not decide on its own whether infiltration is technically possible or whether the water meets the quality requirements.","Split on 25 December 2026 from lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434; this record states only the 75% return of the seventh subparagraph with the transitional rule of the eighth.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434","evidenceIds":["e5"],"note":"Atomic successor: the 75% return for deep lowering of § 2, seventh subparagraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e5","e6"],"note":"Start of the archived version of VLAREM II art. 5.53.6.1.3; the eighth subparagraph excludes activities permitted or acknowledged before 1 July 2025 that started by 31 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b

- inputSha256: `e8d8df6a4a97782f3507180410802ef72c9a91d5165afc5486ef77451f867fef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (cited), flemish-vlarem-ii-1995/p-3367e0e06712d3d70eb3fd35 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b","kind":"obligation","title":"VLAREM II art. 6.5.3.5, first sentence (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): the tank slopes at least 1 cm/m towards the manhole or the fill or gauge opening","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.5. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"ART. 6.5.3.5. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Places the tank with a slope of at least 1 cm/m towards the manhole or the fill or gauge opening.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"For existing tanks, meaning tanks first filled before 1 August 1995, the provisions of chapter 6.5 on ban and/or distance rules and on construction and installation methods do not apply; a tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules (art. 6.5.7.1). Whether the slope rule is such a construction or installation provision is a reading of the text.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.5 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e4","e5","e2","e6"]}],"quantities":[{"text":"Slope of at least 1 cm/m.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists the section heading and the article's version quoted; the Official Gazette texts were not read.","Heating-oil tanks outside chapter 6.5 (for example classified storage installations, or above-ground tanks under section 6.5.2) fall under other provisions that are not covered here. The manhole rule (second sentence) of art. 6.5.3.5 is stated in lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e; annex 5.17.2 and the codes of good practice were not read.","Split on 25 December 2026 from lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24; this record states only the slope rule (first sentence).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24","evidenceIds":["e1"],"note":"Atomic successor: the slope of the tank (art. 6.5.3.5, first sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e2","e7","e8","e9","e5","e1"],"note":"Start of the archived versions of VLAREM II arts. 6.5.1.1 (scope), 6.5.4.1 (supervised placement) and 6.5.7.1 (existing tanks), on which the record relies. Art. 6.5.3.5 is printed in its version from 1 March 2009, so it applied earlier with older wordings of those articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec

- inputSha256: `846452f759c05e7ceef1974a05130c7880345af9af4a6bfd01428667fd9218b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f389c90800b415a2062c326b (cited), flemish-vlarem-ii-1995/p-17ee8dc7a007885350b9db94 (cited), flemish-vlarem-ii-1995/p-4ece3137865d15b43b3ee835 (context), flemish-vlarem-ii-1995/p-a5c1dd727db59d640acc8adb (context), flemish-vlarem-ii-1995/p-b450be85c9d09d3ac9634d51 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (cited), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (context), flemish-vlarem-ii-1995/p-7b114f9e74269e71ff6f8325 (context), flemish-vlarem-ii-1995/p-e82c354fc99b52790dd7b76f (cited), flemish-vlarem-ii-1995/p-1c5a4bebefe103b8bd55e340 (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (context), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d67951eff2b1a61459ede122 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-73d703103a355fb4ae3727bd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5915d93bf1f422629071057a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f730e32aeba3b6012f5f231e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec","kind":"obligation","title":"VLAREM II art. 5.53.4.6 § 1 (groundwater abstractions of section 5.53.4: first-class activities of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12): groundwater level measurements in the production and monitoring wells, monthly and once a year after a stop of at least 24 hours, with the automatic-recording derogation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"§ 1. Het grondwaterpeil in de meest cen­traal gelegen productieput en in de peilputten wordt minimaal maande­lijks gemeten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"In afwijking van het eerste lid, is het stilleggen van de grondwaterwinning gedurende ten minste 24 uur niet vereist als het grondwaterpeil in de meest centraal gelegen productieput en in elke peilfilter in de watervoerende laag waaruit grondwater gewonnen wordt, minstens 6-uurlijks gemeten wordt met een automatisch peilregistratiesysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f389c90800b415a2062c326b","versionStart":"2019-10-01","quote":"ART. 5.53.4.6. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5105981344cd985ee9aa7db","versionStart":"2025-04-08","quote":"§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Hierbij wordt het onon­derbroken gewonnen volume gedurende één uur voor­afgaand aan de meting geno­teerd. Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten. De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Synchroon met de peilmeting wordt ook het totaal gewonnen volume per watervoerende laag geregistreerd. Eénmaal per jaar worden de grondwaterpeilmetingen van het automatisch peilregistratiesysteem gekalibreerd aan de hand van een manuele peilmeting. In elke productieput waarin geen automatisch peilregistratiesysteem aanwezig is, wordt ook minimaal éénmaal per jaar het grondwaterpeil gemeten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e82c354fc99b52790dd7b76f","versionStart":"2025-04-08","quote":"Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, worden in afwijking van artikel 5.53.4.6 met de productieput of -putten ook de injectieput of -putten bedoeld."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-026bb255a560453825cf219a","versionStart":"2025-04-08","quote":"§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cf4220667155f539c1545c86","quote":"5.53.4.6. (01/10/2019 - ...)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cf4220667155f539c1545c86","quote":"5.53.4.1. (08/04/2025 - ...)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5915d93bf1f422629071057a","quote":"5.53.6.2.6. (08/04/2025 - ...)"}],"actor":{"text":"Operator of a groundwater abstraction to which section 5.53.4 applies: since 8 April 2025 only activities classified in the first class of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12 (the section heading in the table of contents still speaks of a permitted volume above 30,000 m3 a year).","evidenceIds":["e5","e4"]},"action":{"text":"Measures the groundwater level at least monthly in the most central production well and in the monitoring wells, noting the volume abstracted without interruption during the hour before the measurement; once a year, after stopping the abstraction for at least 24 hours (unless the environmental permit states otherwise), measures the groundwater level in the production wells and the monitoring wells; carefully notes the stop time and the level readings.","evidenceIds":["e1","e6","e2","e7"]},"conditions":[{"text":"For groundwater abstractions of rubric 53.6, 3° and 4° (thermal energy storage in aquifers; both first class in annex 1, version from 3 November 2026), the production well or wells in art. 5.53.4.6 also mean the injection well or wells (art. 5.53.6.2.6), so the measurements in production wells also cover the injection wells. For rubric 53.6, 4°, monitoring wells are not mandatory (art. 5.53.6.2.5 § 2).","evidenceIds":["e9","e11","e12","e13","e5","e10"]}],"exceptions":[{"text":"In derogation from the first subparagraph, the 24-hour stop is not required if the groundwater level in the most central production well and in every monitoring filter in the aquifer from which groundwater is abstracted is measured at least every 6 hours with an automatic level recording system. In that case the total volume abstracted per aquifer is also registered at the same time as each level measurement, the automatic readings are calibrated once a year against a manual level measurement, and every production well without an automatic level recording system is still measured at least once a year.","evidenceIds":["e3","e8"]},{"text":"The annual stop duration can differ if the permit says otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"At least monthly; once a year after a stop of at least 24 hours, or without a stop under the automatic-recording derogation, which also requires yearly calibration and a yearly measurement in each production well without automatic recording.","evidenceIds":["e1","e2","e3","e8"]},{"text":"Art. 5.53.4.6 in the version from 1 October 2019 and arts. 5.53.4.1 and 5.53.6.2.6 in the version from 8 April 2025, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e4","e14","e5","e15","e16"]}],"quantities":[{"text":"Automatic recording at least every 6 hours; stop of at least 24 hours; measurement during the hour before the monthly reading.","evidenceIds":["e3","e2","e6"]}],"limitations":["Scope: art. 5.53.4.1 § 1 (version from 8 April 2025, quoted as e5) limits section 5.53.4 to first-class activities of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12; the older section heading ('vergunde volume meer dan 30.000 kubieke meter per jaar', table-of-contents passage p-8865362775946ceefe7fda60) no longer describes the scope on its own. Construction dewatering of subrubric 53.2 is not in that list and has its own rules in subsection 5.53.6.1.","The register duty in paragraph 2 (passage p-4ece3137865d15b43b3ee835, outside this batch) is not cited.","Archived VLAREM II consolidation (source SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), whose table of contents lists art. 5.53.4.6 from 1 October 2019 and arts. 5.53.4.1 and 5.53.6.2.6 from 8 April 2025 without an end date. The Official Gazette texts, the classification of the specific abstraction and any permit-specific conditions were not checked.","Art. 5.53.6.2.5 § 2 (version from 8 April 2025) makes monitoring wells not mandatory for abstractions of rubric 53.6, 4°; how the measurements in monitoring wells apply where none have been built is not settled by the text read. The annex 1 version from 26 September 2027 is archived and was not used here.","LR5 improvement 2026-12-25: the action now covers all production wells in the yearly measurement and the noting duties of § 1, first subparagraph; the automatic-recording derogation carries its accompanying duties and is limited to the monitoring filters in the abstracted aquifer; the injection-well rule of art. 5.53.6.2.6 for rubric 53.6, 3° and 4° and the currency of the Codex copy of 13 December 2026 were added.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e

- inputSha256: `d222afc882f8e56560fb99095aa0377f974bf887d6063041750933deba471d4f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (cited), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-99437db87c4a215ba9593522 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-c405b5bbe2091de542d5b089 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dd125486a7d3556d02415b21 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-82eff6ac6394d0cc9800c120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e","kind":"obligation","title":"VLAREM II art. 2.3.6.4, second subparagraph (section 2.3.6 policy tasks, version from 1 August 2008): when a public sewer is built or rebuilt, in any area, a separate system is built unless the implementation plan provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2ca2bb2b687b1228c3b0499","versionStart":"2008-08-01","quote":"Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2ca2bb2b687b1228c3b0499","versionStart":"2008-08-01","quote":"ART. 2.3.6.4. (vanaf 2008-08-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4382f18c7a06180f368ce9db","quote":"Afdeling 2.3.6. Beleidstaken"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4382f18c7a06180f368ce9db","quote":"2.3.6.4. (01/08/2008 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-dd125486a7d3556d02415b21","versionStart":"2026-12-12","quote":"het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;"}],"actor":{"text":"Whoever has a public sewer built or rebuilt. The article sits in section 2.3.6 'Beleidstaken' (policy tasks) and does not name the responsible body; it does not by itself impose a duty on a contractor that carries out the works.","evidenceIds":["e1","e3"]},"action":{"text":"Builds a separate system when a public sewer is built or rebuilt, regardless of the area.","evidenceIds":["e1"]},"conditions":[{"text":"Public sewer installation or renewal.","evidenceIds":["e1"]}],"exceptions":[{"text":"The implementation plan ('uitvoeringsplan', defined in art. 1.1.2 as the plan that regulates the execution and timing of the projects for the municipal and supra-municipal sanitation obligation and their necessary coordination) may provide otherwise.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Art. 2.3.6.4 in the version from 1 August 2008, listed with no end date in the Codex copy of 13 December 2026; the art. 1.1.2 definition is quoted from its version from 12 December 2026.","evidenceIds":["e2","e4","e5"]}],"limitations":["Archived VLAREM II consolidation (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) for the section heading, the version list and the art. 1.1.2 definition; the Official Gazette texts were not read.","Which body decides on and is answerable for building or rebuilding a public sewer follows from other water-policy instruments that were not read here. The article does not address contractors; any relevance for a contractor comes from the project design or contract, which this record does not cover.","LR5 improvement 2026-12-25: the article, its section 2.3.6 'Beleidstaken', the version dates and the art. 1.1.2 definition of the implementation plan were added; the actor no longer suggests that the article binds whoever installs the sewer.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24

- inputSha256: `f66cb40041c8ab23a88ae833e782e5e8c091e6bf7d52f68ea2ae4c8441ec6a48`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (cited), flemish-vlarem-ii-1995/p-3367e0e06712d3d70eb3fd35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24","kind":"threshold","title":"Fuel tank slope and manhole requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft."}],"actor":{"text":"Party installing a tank within the scope of article 6.5.3.5","evidenceIds":["e1"]},"action":{"text":"Slope the tank towards the manhole or fill/level opening and provide a manhole when the water-capacity threshold is reached.","evidenceIds":["e1"]},"quantities":[{"text":"Slope at least 1 cm/m; for water capacity at least 3,000 litres, manhole inscribed circle diameter at least 0.50 m.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","LR5 improvement 2026-12-25: split into lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b and lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e because art. 6.5.3.5 holds two requirements with different triggers (the slope for every tank, the manhole from a water capacity of 3,000 litres)."],"lifecycle":{"state":"SPLIT","reason":"Art. 6.5.3.5 holds two requirements with different triggers. Successors: lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b (the slope of the tank, first sentence); lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e (the manhole for tanks of 3,000 litres or more, second sentence).","successorIds":["lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b","lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e"]}}
```

## lk-cdd56278-f35c-457d-8125-97b9d43531b1

- inputSha256: `c7272f3a1ca0b6ab75346797496b447e178544a1019d3beaba4af3ff20811314`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdd56278-f35c-457d-8125-97b9d43531b1","kind":"obligation","title":"Brudalex art. 3.7.1 §§ 1, 3 and 4 (separate collection of non-household waste, § 1 in the wording of the decree of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams (PMD packaging, paper and cardboard, packaging glass, bio-waste, hazardous waste, extended-producer-responsibility waste and used cooking oil, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping, animal by-products, infectious care waste and rubble); holders of waste from building and demolition sites that need no declaration or environmental permit, and holders of waste arising on board vehicles, trains, aircraft and ships, are exempt from § 1 except for sorting hazardous waste; under art. 3.7.2 the streams may be collected in the same container or vehicle if kept apart in separate receptacles","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts the listed streams: PMD packaging without contents of at most 8 litres, dry and clean paper and cardboard, colourless and coloured packaging glass, bio-waste (garden and park waste; food and kitchen waste of offices, restaurants, wholesale, canteens, catering and shops and similar food-industry waste), hazardous waste, waste to be collected separately under extended producer responsibility and used cooking oils and fats, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film other than PMD, plastic strapping, animal by-products, infectious care waste, and rubble.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 3.7.2 (in force 1 August 2025 per the archived note): the streams of art. 3.7.1 § 1 collected in the Brussels-Capital Region may be gathered in the same container or the same vehicle, provided they are kept apart in separate receptacles.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The holder of waste produced on building and demolition sites that are not subject to a declaration or an environmental permit under the permits ordinance is not subject to § 1, except for sorting hazardous waste (§ 3).","evidenceIds":["e4"]},{"text":"The holder of waste arising on board vehicles, trains, aircraft and ships is not subject to § 1, except for sorting hazardous waste (§ 4).","evidenceIds":["e6"]}],"timing":[{"text":"The archived note after the article gives 8 August 2022 as the entry into force of § 1 as replaced by the decree of 23 June 2022 (art. 1.29); whether every listed stream applied from that day is not established on the archived text (see legalValidity).","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split by article into lk-487891ae-54af-41d5-861a-452d0d38d7d7 (art. 3.7.1 §§ 1, 3 and 4) and lk-0420d869-e064-48ca-8f09-b69e1a24e193 (art. 3.7.2), because the two articles have their own wordings and start dates. This record is kept unchanged otherwise as history.","LR5 improvement 2026-12-25: split from lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587 (art. 3.7.1 §§ 1-3); this record holds § 1 with the § 3 and § 4 exemptions, which refer only to § 1. The chapter 17 rule of § 2 is lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9. Added § 4 (vehicles) and art. 3.7.2 (same container if kept apart). The amending decree of 23 June 2022 with its own start and transitional clauses is not archived, so whether one of the listed streams started later than 8 August 2022 is not established. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites; separate proposition) and was not verified here. Art. 19 of the waste ordinance is held by lk-42fec2de-ed96-4293-afd9-a796190dd23a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8","e5"],"note":"Latest start among the parts this record states: art. 3.7.2 (streams in one container or vehicle) has its present wording from 1 August 2025. § 1 with the sixteen streams was replaced by art. 1.29 of the decree of 23 June 2022 from 8 August 2022; §§ 3 and 4 are older. The decrees of 23 June 2022 and 24 October 2024 are not archived; the dates are those in the Justel notes, and a separate start for single streams was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 1 with the § 3 and § 4 exemptions (sixteen streams for holders of non-household waste)."}],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 3.7.1 §§ 1, 3 and 4 (sixteen streams, § 1 in force in its present wording from 8 August 2022) and art. 3.7.2 (streams in one container or vehicle if kept apart, present wording from 1 August 2025) are separate articles with different wordings and start dates. Original meaning and history are kept.","successorIds":["lk-487891ae-54af-41d5-861a-452d0d38d7d7","lk-0420d869-e064-48ca-8f09-b69e1a24e193"]}}
```

## lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434

- inputSha256: `e1bfbb0922e27ad067c7eec9676cf86631c07513911786f797e268154c658bad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434","kind":"threshold","title":"VLAREM II art. 5.53.6.1.3 § 2, fifth to eighth subparagraphs (construction dewatering): unless the permit states otherwise and if the water meets the quality requirements, at least part of the dewatering water of an excavation active for more than 30 days is returned underground where an infiltration facility can be placed on public domain or site land reachable with a pipe of at most 200 m from the pump (500 m for class 1 excavations active more than six months), and at least 75% of the extracted flow is returned for parts of an installation active more than 30 days lowering the groundwater more than 6 m below ground level; not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2) linked to an excavation.","evidenceIds":["e1","e3"]},"action":{"text":"Returns at least part of the dewatering water underground, or at least 75% of the extracted flow for deep lowering, when the conditions are met.","evidenceIds":["e3","e5"]},"conditions":[{"text":"The dewatering water meets the quality requirements of the second and third subparagraphs.","evidenceIds":["e3","e5"]},{"text":"Partial return: excavation active more than 30 days and an infiltration facility can be placed on public domain or on site land, reachable via public domain or site land with a pipe of at most 200 m from the pump.","evidenceIds":["e3"]},{"text":"75% return: parts of the installation for an excavation active more than 30 days with maximum lowering more than six metres below ground level.","evidenceIds":["e5"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3","e4","e5"]},{"text":"Not applicable to activities permitted or acknowledged before 1 July 2025 that started by 31 December 2026.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Distance 200 m, raised to 500 m for dewatering linked to a class 1 excavation active more than six months; 30 days; 6 m; at least 75% of the extracted flow.","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.3 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","'Class 1' refers to the classification of the dewatering in VLAREM I, not checked here. Distances and durations are inputs a planner could show; Flie must not decide on its own whether infiltration is technically possible.","LR5 improvement 2026-12-25: split into lk-133bf969-52cb-4844-9488-978c0debe0c4 and lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654 because the partial return of § 2, fifth and sixth subparagraphs, and the 75% return of the seventh subparagraph have separate triggers and quantities.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Art. 5.53.6.1.3 § 2, fifth and sixth subparagraphs, and its seventh subparagraph are separate duties with their own triggers. Successors: lk-133bf969-52cb-4844-9488-978c0debe0c4 (the partial return within 200 m or 500 m); lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654 (the 75% return for lowering of more than 6 m).","successorIds":["lk-133bf969-52cb-4844-9488-978c0debe0c4","lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654"]}}
```

## lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14

- inputSha256: `f438e41744324d307e6eda0ad3ca99981ff2cb02ed72885459f61a31f0f42c27`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (cited), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3ad3ae279e34634dac9acb3b (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (context), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (cited), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14","kind":"prohibition","title":"VLAREM II art. 5.41.1.5 § 3 (chapter 5.41 textile, installations of rubric 41 of the classification list, version from 1 March 2009): substances that may not be used","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"§ 3. Onderstaande stoffen mogen niet gebruikt worden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"2° pentachloorfenol (PCP) houdende kleurstoffen"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC)."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1ee20e5ed501a245ef32253b","quote":"5.41.1.5. (01/03/2009 - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2a5e9be407513beec617d45","versionStart":"2009-03-01","quote":"ART. 5.41.1.5. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation of rubric 41 of the classification list, to which chapter 5.41 'Textiel' applies (art. 5.41.1.1).","evidenceIds":["e8","e9"]},"action":{"text":"Does not use: carcinogenic azo dyes and azo dyes that split off carcinogenic aromatic amines under reductive conditions (1°); dyes containing pentachlorophenol (PCP) (2°); DSDMAC, DHTDMAC and DTDMAC (6°); and, for the uses named: Cr VI for oxidation of sulphur and vat dyes ('zwavel en kuipkleurstoffen') (3°), arsenic, pentachlorophenol and organotin compounds for rot-proofing, moth-proofing and anti-mite treatments (4°), and EDTA and DTPA for softening process water (5°).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Points 1°, 2° and 6° name no purpose; points 3°, 4° and 5° ban the substance for the use they name.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Art. 5.41.1.5 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e11","e10"]}],"limitations":["Archived VLAREM II consolidation (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) for the chapter heading and the version list; the Official Gazette texts were not read. Art. 5.41.1.1 carries no version date in either copy.","Rubric 41 of the classification list (annex 1) is not archived, so which textile activities and classes it covers is unknown here. This article does not extend the ban to installations outside chapter 5.41, such as timber treatment.","LR5 improvement 2026-12-25: the textile chapter scope (art. 5.41.1.1, rubric 41) and the version dates were added; the action now separates the bans without a stated purpose (1°, 2°, 6°) from those tied to a use (3°, 4°, 5°).","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-0420d869-e064-48ca-8f09-b69e1a24e193, lk-487891ae-54af-41d5-861a-452d0d38d7d7, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (cited by lk-0420d869-e064-48ca-8f09-b69e1a24e193, lk-487891ae-54af-41d5-861a-452d0d38d7d7, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-cba703c6d50ca7b1812ef74d (context by lk-0420d869-e064-48ca-8f09-b69e1a24e193, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.8.1. De waarde van de energie-efficiëntieformule, zoals bedoeld in voetnoot (*) van bijlage II van de ordonnantie afvalstoffen wordt vermenigvuldigd met een klimaatcorrectiefactor (CCF), zoals bepaald in bijlage 11.
Afdeling 2. [1 - Belasting op het verbranden van afvalstoffen]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
Onderafdeling 1. [1 - Definities]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d67951eff2b1a61459ede122 (cited by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.4.8.
5.53.4.8. (24/06/2021 - ...)
[Afdeling 5.53.5. Aanleg, wijziging of verbouwing van een grondwaterwinning buitendienststellingen (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.5.1.
5.53.5.1. (06/10/2024 - ...)
5.53.5.2.
5.53.5.2. (26/11/2022 - ...)
[Afdeling 5.53.6. Specifieke voorschriften (ing. B.V.R. 19 januari 1999, art. 240)]
Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
5.53.6.1.1.
5.53.6.1.1. (08/04/2025 - ...)
5.53.6.1.2.
5.53.6.1.2. (08/04/2025 - ...)
5.53.6.1.3.
5.53.6.1.3. (08/04/2025 - ...)
5.53.6.1.4.
5.53.6.1.4. (08/04/2025 - ...)
5.53.6.1.5.
5.53.6.1.5. (08/04/2025 - ...)
5.53.6.1.6.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-73d703103a355fb4ae3727bd (context by lk-133bf969-52cb-4844-9488-978c0debe0c4, lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654, lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.1.6. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/1. Bemalingen die noodzakelijk zijn om het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden of om onderhoudswerken uit te voeren
5.53.6.1/1.1.
5.53.6.1/1.1. (08/04/2025 - ...)
5.53.6.1/1.2.
5.53.6.1/1.2. (08/04/2025 - ...)
5.53.6.1/1.3.
5.53.6.1/1.3. (08/04/2025 - ...)
5.53.6.1/1.4.
5.53.6.1/1.4. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/2. Draineringen
5.53.6.1/2.1.
5.53.6.1/2.1. (06/10/2024 - ...)
5.53.6.1/2.2.
5.53.6.1/2.2. (06/10/2024 - ...)
5.53.6.1/2.3.
5.53.6.1/2.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]
5.53.6.2.1.
5.53.6.2.1. (08/04/2025 - ...)
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-487891ae-54af-41d5-861a-452d0d38d7d7, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-487891ae-54af-41d5-861a-452d0d38d7d7, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b, lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-ca022fc51bd765aac53b02b3 (cited by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b, lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.5.3.5. (vanaf 2009-03-01)
De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft.
BIJLAGE 4.8. (vanaf 2009-03-01)
...
BIJLAGE 5.16.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-3367e0e06712d3d70eb3fd35 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b, lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.1.0.3. (vanaf 2009-06-25)
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2017aed61506e6027dc736dd (cited by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1d30507da1cb9fc087cb820c (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (cited by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (context by lk-57387a1e-efbe-4a42-bd5e-2a688bd4e27e, lk-a7dac386-adf7-4eff-8ef9-a7aee9270e9b)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f389c90800b415a2062c326b (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.4.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-17ee8dc7a007885350b9db94 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 1. Het grondwaterpeil in de meest cen­traal gelegen productieput en in de peilputten wordt minimaal maande­lijks gemeten. Hierbij wordt het onon­derbroken gewonnen volume gedurende één uur voor­afgaand aan de meting geno­teerd. Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten. De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd.
In afwijking van het eerste lid, is het stilleggen van de grondwaterwinning gedurende ten minste 24 uur niet vereist als het grondwaterpeil in de meest centraal gelegen productieput en in elke peilfilter in de watervoerende laag waaruit grondwater gewonnen wordt, minstens 6-uurlijks gemeten wordt met een automatisch peilregistratiesysteem. Synchroon met de peilmeting wordt ook het totaal gewonnen volume per watervoerende laag geregistreerd. Eénmaal per jaar worden de grondwaterpeilmetingen van het automatisch peilregistratiesysteem gekalibreerd aan de hand van een manuele peilmeting. In elke productieput waarin geen automatisch peilregistratiesysteem aanwezig is, wordt ook minimaal éénmaal per jaar het grondwaterpeil gemeten.
```

### flemish-vlarem-ii-1995 p-4ece3137865d15b43b3ee835 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 2. De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een regis­ter, dat ter plaatse of in een gecentraliseerde data­bank van het bedrijf ter inzage wordt gehouden van de toezicht­houdende ambtenaren.
```

### flemish-vlarem-ii-1995 p-a5c1dd727db59d640acc8adb (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART 5.45.1.7. (vanaf 2019-10-01)
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden in de waterzuivering, inclusief de slibontwatering, polymeren gebruikt die geen minerale olie bevatten.
```

### flemish-vlarem-ii-1995 p-b450be85c9d09d3ac9634d51 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.4.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-1995 p-7b114f9e74269e71ff6f8325 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§3. Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, wordt in afwijking van artikel 5.53.4.5, §2, het grondwater uit zowel een onttrekkings- als injectiefilter jaarlijks geanalyseerd door een erkend laboratorium in de discipline water, deeldomein grondwater, als vermeld in artikel 6, 5°, a), van het VLAREL. Als er verschillende bronparen zijn, wordt altijd hetzelfde bronpaar gevolgd en bij voorkeur het paar met het grootste debiet.
```

### flemish-vlarem-ii-1995 p-e82c354fc99b52790dd7b76f (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.6.2.6. (vanaf 2025-04-08)
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, worden in afwijking van artikel 5.53.4.6 met de productieput of -putten ook de injectieput of -putten bedoeld.
```

### flemish-vlarem-ii-1995 p-1c5a4bebefe103b8bd55e340 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.6.2.7. (vanaf 2025-04-08)
De putten worden geregenereerd op mechanische wijze. Als een chemische reiniging noodzakelijk is, legt de exploitant voorafgaandelijk een plan van aanpak ter goedkeuring voor aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, blijft de spui bij de regeneratie van de putten beperkt tot maximaal 500 m3 per put per jaar. Spuiwater dat niet afkomstig is van de chemische regeneratie van de putten, wordt bij voorkeur geherinfiltreerd of, als dat niet mogelijk is, nuttig gebruikt.
Het spuiwater dat niet afkomstig is van de chemische regeneratie van de putten en dat niet geherinfiltreerd of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
Lozing van het spuiwater dat niet afkomstig is van de chemische regeneratie van de putten op een openbare riolering, is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die aangesloten is op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het spuiwater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5915d93bf1f422629071057a (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.2.2.
5.53.6.2.2. (08/04/2025 - ...)
5.53.6.2.3.
5.53.6.2.3. (08/04/2025 - ...)
5.53.6.2.4.
5.53.6.2.4. (04/10/2014 - ...)
5.53.6.2.5.
5.53.6.2.5. (08/04/2025 - ...)
5.53.6.2.6.
5.53.6.2.6. (08/04/2025 - ...)
5.53.6.2.7.
5.53.6.2.7. (08/04/2025 - ...)
5.53.6.2.8.
5.53.6.2.8. (31/03/2012 - ...)
5.53.6.2.9.
5.53.6.2.9. (08/04/2025 - ...)
5.53.6.2.10.
5.53.6.2.10. (31/03/2012 - ...)
[Onderafdeling 5.53.6.3. Grondwaterwinningen voor de openbare watervoorziening]
5.53.6.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f730e32aeba3b6012f5f231e (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.3.1. (23/02/2017 - ...)
5.53.6.3.2.
5.53.6.3.2. (21/05/2008 - ...)
5.53.6.3.2/1.
5.53.6.3.2/1. (06/10/2024 - ...)
5.53.6.3.3.
5.53.6.3.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.4. Grondwaterwinningen met ondergronds beluchten van grondwater (ing. BVR 16 mei 2014, art. 408, I: 4 oktober 2014)]
5.53.6.4.1.
5.53.6.4.1. (04/10/2014 - ...)
5.53.6.4.2.
5.53.6.4.2. (04/10/2014 - ...)
5.53.6.4.3.
5.53.6.4.3. (04/10/2014 - ...)
5.53.6.4.4.
5.53.6.4.4. (04/10/2014 - ...)
5.53.6.4.5.
5.53.6.4.5. (23/02/2017 - ...)
Onderafdeling 5.53.6.5. Proefpompingen en proefbemalingen
5.53.6.5.1.
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-738c0b6bfb58582ed58ae2a8 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
2.2.4.6.1.
2.2.4.6. (11/04/2022 - ...)
HOOFDSTUK 2.3. MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATEREN EN BE-LEIDSTAKEN TER ZAKE
2.3.0.1.
2.3.0.1. (01/01/2019 - ...)
Afdeling 2.3.1. [Milieukwaliteitsnormen voor oppervlaktewateren en beleidstaken terzake (verv. BVR 21 mei 2010, art. 6)]
2.3.1.1.
2.3.1.1. (01/01/2019 - ...)
2.3.1.2.
2.3.1.2. (21/01/2011 - ...)
2.3.1.3.
2.3.1.3. (06/12/2026 - ...)
[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]
2.3.1bis/1.
2.3.1bis/1. (21/01/2011 - ...)
Afdeling 2.3.2. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor drinkwaterproduktie
2.3.2.1.
2.3.2.1. (... - ...)
Afdeling 2.3.3. Milieukwaliteitsnormen voor oppervlaktewateren, met de bestemming zwemwater
2.3.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4382f18c7a06180f368ce9db (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
2.3.3.1. (15/05/2008 - ...)
Afdeling 2.3.4. [... (opgeh. BVR 16 oktober 2015, art. 6, I: 11 december 2015)]
2.3.4.1.
2.3.4.1. (11/12/2015 - ...)
2.3.4.2.
2.3.4.2. (11/12/2015 - ...)
Afdeling 2.3.5. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor schelpdieren
2.3.5.1.
2.3.5.1. (... - ...)
Afdeling 2.3.6. Beleidstaken
2.3.6.1.
2.3.6.1. (01/01/2019 - ...)
2.3.6.2.
2.3.6.2. (01/01/2019 - ...)
2.3.6.3.
2.3.6.3. (01/01/2019 - ...)
2.3.6.4.
2.3.6.4. (01/08/2008 - ...)
2.3.6.5.
2.3.6.5. (13/02/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-99437db87c4a215ba9593522 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
Afdeling 2.3.7. Beoordeling en beheer van de zwemwaterkwaliteit
Onderafdeling 2.3.7.1. Doelstellingen en toepassingsgebied
2.3.7.1.1.
2.3.7.1.1. (01/01/2019 - ...)
Onderafdeling 2.3.7.2. Aanwijzing van zwemwateren
2.3.7.2.1.
2.3.7.2.1. (15/05/2008 - ...)
2.3.7.2.2.
2.3.7.2.2. (01/06/2023 - ...)
2.3.7.2.3.
2.3.7.2.3. (15/05/2008 - ...)
Onderafdeling 2.3.7.3. Indeling en kwaliteitsstatus van zwemwateren
2.3.7.3.1.
2.3.7.3.1. (15/05/2008 - ...)
2.3.7.3.2.
2.3.7.3.2. (15/05/2008 - ...)
2.3.7.3.3.
2.3.7.3.3. (15/05/2008 - ...)
2.3.7.3.4.
2.3.7.3.4. (01/06/2023 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c405b5bbe2091de542d5b089 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dd125486a7d3556d02415b21 (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-82eff6ac6394d0cc9800c120 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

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

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-1f30ead0ad14996071444017 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1ee20e5ed501a245ef32253b (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3ad3ae279e34634dac9acb3b (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.42.0.1.
5.42.0.1. (... - ...)
HOOFDSTUK 5.43. [STOOKINSTALLATIES (verv. BVR 7 juni 2013, art. 181, I: 20 september 2013)]
Afdeling 5.43.1. Algemene bepalingen]
5.43.1.1.
5.43.1.1. (20/09/2013 - ...)
5.43.1.2.
5.43.1.2. (03/11/2026 - ...)
5.43.1.3.
5.43.1.3. (04/10/2014 - ...)
5.43.1.4.
5.43.1.4. (21/12/2017 - ...)
Afdeling 5.43.2. [Kleine en middelgrote stookinstallaties (verv. BVR 27 oktober 2017, art. 14, I: 21 december 2017)]
5.43.2.1.
5.43.2.1. (21/12/2017 - ...)
5.43.2.2.
5.43.2.2. (21/12/2017 - ...)
5.43.2.3.
5.43.2.3. (21/12/2017 - ...)
5.43.2.4.
```

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

